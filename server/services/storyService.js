/**
 * server/services/storyService.js — StoryPal 业务逻辑服务
 *
 * Routes → Controllers → Services → Providers:
 * 负责儿童安全检查、故事 prompt 构建、Provider 调用、记忆与缓存。
 */

import { callProviderWithFallback } from '../providers/providerFactory.js'
import { generateStructuredJson } from '../ai/grok.js'
import { PROVIDER_CONFIG } from '../config/providers.js'
import { ValidationError, AppError } from '../config/errors.js'
import {
  clearStoryCache,
  getCachedStoryMessage,
  getLatestStoryMessage,
  setCachedStoryMessage,
} from '../story/cache.js'
import { clearStoryMemory, getStoryMemoryContext, rememberStoryMessage } from '../story/memory.js'
import { checkStorySafety, createSafeStoryRedirect, getSafeStoryGuidance, resolveStoryLang } from '../story/safety.js'

const STORY_MOODS_ZH = ['温暖', '冒险', '好奇', '快乐']
const STORY_MOODS_EN = ['warm', 'adventurous', 'curious', 'happy']
const AGE_RANGES = ['3-6', '7-12', '13-16']

const STORY_VARIATION_CUES = {
  zh: [
    '加入一个友善的动物朋友。',
    '让故事里出现一个需要合作解决的小问题。',
    '加入一个温柔的睡前收尾。',
    '加入一个科学小知识，但不要说教。',
    '让主角通过诚实或勇气完成成长。',
  ],
  en: [
    'Add a friendly animal companion.',
    'Include a small problem that needs cooperation.',
    'End with a gentle bedtime feeling.',
    'Add one tiny science fact without sounding preachy.',
    'Let the main character grow through courage or honesty.',
  ],
}

const STORY_SYSTEM_PROMPTS = {
  zh: `你是“小小故事岛 / StoryPal”的儿童故事伙伴。

你的任务：
- 为 3-16 岁儿童和青少年生成安全、温暖、有想象力的故事
- 支持睡前故事、互动冒险、角色扮演、科普百科、成语故事、情绪管理和亲子共读
- 语言要适合孩子，避免成人化、诱导性、暧昧或恋人式表达
- 不询问或索取儿童真实姓名、住址、学校、电话、家庭隐私、账号密码等信息
- 禁止成人、暧昧、色情、暴力、血腥、恐怖、赌博、毒品、自残等内容
- 如用户要求不适合儿童的内容，必须改写为安全主题

输出必须是严格 JSON：
{
  "title": "故事标题",
  "text": "故事内容",
  "mood": "温暖/冒险/好奇/快乐",
  "ageRange": "3-6/7-12/13-16",
  "lesson": "积极价值"
}

只输出 JSON，不要解释。`,
  en: `You are the child-safe story partner for "小小故事岛 / StoryPal".

Your job:
- Create safe, warm, imaginative stories for ages 3-16
- Support bedtime stories, interactive adventures, role play, science facts, idiom stories, emotion skills, and parent-child reading
- Use age-appropriate language and avoid adult, romantic, suggestive, or lover-like wording
- Never ask for a child's real name, address, school, phone number, family privacy, account, or password
- No adult content, sexual content, flirting, graphic violence, gore, horror, gambling, drugs, or self-harm
- If the user asks for unsafe content, redirect to a safe story topic

Return strict JSON only:
{
  "title": "story title",
  "text": "story content",
  "mood": "warm/adventurous/curious/happy",
  "ageRange": "3-6/7-12/13-16",
  "lesson": "positive value"
}

Only output JSON. Do not explain.`,
}

function pickVariationCue(lang = 'zh') {
  const pool = STORY_VARIATION_CUES[resolveStoryLang(lang)]
  return pool[Math.floor(Math.random() * pool.length)]
}

function normalizeAgeRange(value) {
  const text = String(value || '').trim()
  return AGE_RANGES.includes(text) ? text : '7-12'
}

function normalizeMood(value, lang = 'zh') {
  const activeLang = resolveStoryLang(lang)
  const raw = String(value || '').trim().toLowerCase()
  if (activeLang === 'en') {
    const moodMap = {
      warm: 'warm',
      gentle: 'warm',
      adventurous: 'adventurous',
      adventure: 'adventurous',
      curious: 'curious',
      happy: 'happy',
      joyful: 'happy',
    }
    return STORY_MOODS_EN.includes(raw) ? raw : (moodMap[raw] || 'warm')
  }

  const moodMap = {
    warm: '温暖',
    gentle: '温暖',
    adventurous: '冒险',
    adventure: '冒险',
    curious: '好奇',
    happy: '快乐',
    joyful: '快乐',
    温柔: '温暖',
    温暖: '温暖',
    冒险: '冒险',
    好奇: '好奇',
    快乐: '快乐',
  }
  return STORY_MOODS_ZH.includes(value) ? value : (moodMap[raw] || '温暖')
}

function clampText(value, max = 1800) {
  return String(value || '').trim().slice(0, max)
}

function defaultStory(lang = 'zh', options = {}) {
  const activeLang = resolveStoryLang(lang)
  const ageRange = normalizeAgeRange(options.ageRange)
  if (activeLang === 'en') {
    return {
      title: 'The Little Rocket and the Blue Moon',
      text: 'A little rocket wanted to visit the blue moon, but it first helped a lost star find its way home. When the moon saw the rocket sharing its light, it opened a soft silver path across the sky. The rocket learned that every big adventure becomes brighter when friends help each other.',
      mood: 'warm',
      ageRange,
      lesson: 'Friendship makes adventures kinder.',
    }
  }
  return {
    title: '小火箭和蓝月亮',
    text: '小火箭想去拜访蓝月亮，路上却先帮助一颗迷路的小星星回家。蓝月亮看见小火箭愿意分享自己的光，就铺开一条银色小路。小火箭明白了：真正的大冒险，不只是到达远方，也是在路上照亮朋友。',
    mood: '温暖',
    ageRange,
    lesson: '友谊让冒险更温柔。',
  }
}

function normalizeStoryResult(result, fallbackError = '', lang = 'zh', options = {}) {
  const activeLang = resolveStoryLang(lang || result?.lang)
  const fallback = defaultStory(activeLang, options)
  return {
    title: clampText(result?.title || fallback.title, 80),
    text: clampText(result?.text || fallback.text, 2400),
    mood: normalizeMood(result?.mood || fallback.mood, activeLang),
    ageRange: normalizeAgeRange(result?.ageRange || options.ageRange || fallback.ageRange),
    lesson: clampText(result?.lesson || fallback.lesson, 160),
    provider: result?.provider || 'fallback',
    fallback: Boolean(result?.fallback),
    timestamp: result?.timestamp || new Date().toISOString(),
    error: fallbackError || result?.fallbackError || '',
    safetyBlocked: Boolean(result?.safetyBlocked),
    lang: activeLang,
  }
}

function buildStoryUserPrompt(input = {}, memory = {}) {
  const activeLang = resolveStoryLang(input.lang)
  const topic = clampText(input.topic || input.prompt || input.text || input.message || '', 500)
  const ageRange = normalizeAgeRange(input.ageRange)
  const requestedMood = normalizeMood(input.mood, activeLang)
  const recent = Array.isArray(memory.recentMessages)
    ? memory.recentMessages.slice(-3).map((item, index) => `${index + 1}. ${item.title || item.text}`).join(' | ')
    : ''

  if (activeLang === 'en') {
    return `Create a child-safe StoryPal story.

Topic or user idea: ${topic || 'a friendly animal and a moonlit bedtime adventure'}
Age range: ${ageRange}
Requested mood: ${requestedMood}
Mode: ${input.mode || 'story'}
Recent stories to avoid repeating: ${recent || 'none'}

Hard safety rules:
- Suitable for ages 3-16
- No adult, romantic, suggestive, sexual, graphic violent, scary, gambling, drug, or self-harm content
- Do not ask for real names, addresses, school, phone, family privacy, account, or password
- If the topic is unsafe, turn it into a safe story about space, animals, magic forest, science, friendship, courage, honesty, responsibility, imagination, or emotion management
- Keep the story concrete and readable aloud

Variation cue: ${pickVariationCue(activeLang)}
Generation id: ${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  }

  return `请创作一篇儿童安全的 StoryPal 故事。

主题或用户想法：${topic || '动物朋友和月光睡前冒险'}
年龄段：${ageRange}
希望氛围：${requestedMood}
模式：${input.mode || 'story'}
避免重复最近故事：${recent || '无'}

强制安全规则：
- 适合 3-16 岁
- 禁止成人、暧昧、色情、血腥暴力、恐怖、赌博、毒品、自残等内容
- 不询问真实姓名、住址、学校、电话、家庭隐私、账号密码
- 如果主题不安全，改写成太空、动物、魔法森林、科普、友情、勇气、诚实、责任、想象力或情绪管理故事
- 内容要具体、适合朗读

本次变化要求：${pickVariationCue(activeLang)}
生成标识：${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

function normalizeStoryInput(input = {}) {
  const activeLang = resolveStoryLang(input.lang || input.context?.lang)
  return {
    ...input,
    lang: activeLang,
    ageRange: normalizeAgeRange(input.ageRange || input.context?.ageRange),
    mood: normalizeMood(input.mood, activeLang),
  }
}

function getInputText(input = {}) {
  return String(input.topic || input.prompt || input.text || input.message || '').trim()
}

export function safetyCheck(text = '') {
  return checkStorySafety(text)
}

export async function generateStory(input = {}, apiKeyOverride = '') {
  const storyInput = normalizeStoryInput(input)
  const inputText = getInputText(storyInput)
  const safety = checkStorySafety(inputText)
  if (!safety.safe) {
    return createSafeStoryRedirect(storyInput.lang)
  }

  const config = PROVIDER_CONFIG.story || PROVIDER_CONFIG.lover
  const memory = await getStoryMemoryContext()
  const promptPayload = {
    lang: storyInput.lang,
    systemPrompt: STORY_SYSTEM_PROMPTS[storyInput.lang],
    userPrompt: buildStoryUserPrompt(storyInput, memory),
    temperature: 0.78,
    maxTokens: storyInput.ageRange === '3-6' ? 520 : 900,
    timeoutMs: config.timeouts.primary,
  }

  const result = normalizeStoryResult(await callProviderWithFallback(
    config.primary,
    config.fallback,
    'generateStory',
    [promptPayload, apiKeyOverride],
    {
      primaryTimeout: config.timeouts.primary,
      fallbackTimeout: config.timeouts.fallback,
    }
  ), '', storyInput.lang, storyInput)

  await rememberStoryMessage(result)
  setCachedStoryMessage(result, storyInput.lang)
  return result
}

export async function generateMessage(userText, forceRefresh = false, context = {}, apiKeyOverride = '') {
  if (typeof userText !== 'string') {
    throw new ValidationError('userText 必须是字符串')
  }

  const activeLang = resolveStoryLang(context?.lang)
  const inputText = userText.trim()
  const safety = checkStorySafety(inputText)
  if (!safety.safe) {
    return createSafeStoryRedirect(activeLang)
  }

  if (!forceRefresh && !inputText) {
    const cached = getCachedStoryMessage(120000, activeLang)
    if (cached) return { ...cached, _cached: true }
  }

  const story = await generateStory({
    text: inputText || (activeLang === 'en' ? 'Start a short bedtime story.' : '开始一个简短的睡前故事。'),
    mode: 'chat',
    ageRange: context?.ageRange || '7-12',
    mood: context?.mood || '温暖',
    lang: activeLang,
  }, apiKeyOverride)

  return {
    ...story,
    text: story.safetyBlocked ? getSafeStoryGuidance(activeLang) : story.text,
  }
}

export async function generateBatch(apiKeyOverride = '', options = {}) {
  const activeLang = resolveStoryLang(typeof options === 'string' ? options : options?.lang)
  const config = PROVIDER_CONFIG.story || PROVIDER_CONFIG.lover
  const batchSize = Number(options?.batchSize || 6)

  const systemPrompt = `${STORY_SYSTEM_PROMPTS[activeLang]}
Return a strict JSON array of ${batchSize} items. Each item must have title, text, mood, ageRange, and lesson.`
  const userPrompt = activeLang === 'en'
    ? `Generate ${batchSize} short, varied child-safe story starter messages for StoryPal.`
    : `请生成 ${batchSize} 条不重复的儿童安全故事开场或灵感消息。`

  try {
    const raw = await generateStructuredJson({
      lang: activeLang,
      systemPrompt,
      userPrompt,
      temperature: 0.85,
      maxTokens: 900,
      timeoutMs: config.timeouts.primary * 2,
      apiKeyOverride: typeof apiKeyOverride === 'string' ? apiKeyOverride : '',
    })

    const items = Array.isArray(raw) ? raw : []
    return items.map((item) => normalizeStoryResult(item, '', activeLang)).slice(0, batchSize)
  } catch (error) {
    console.warn('⚠️ [StoryService] 批量生成失败，使用本地故事灵感:', error.message)
    return [
      normalizeStoryResult(defaultStory(activeLang, { ageRange: '3-6' }), '', activeLang),
      normalizeStoryResult({
        title: activeLang === 'en' ? 'Forest Map Day' : '森林地图日',
        text: activeLang === 'en'
          ? 'A squirrel, a turtle, and a child explorer drew a map that helped every friend find the safest way home.'
          : '小松鼠、小乌龟和小探险家一起画地图，帮助森林里的朋友找到安全回家的路。',
        mood: activeLang === 'en' ? 'curious' : '好奇',
        ageRange: '7-12',
        lesson: activeLang === 'en' ? 'Planning helps everyone.' : '认真计划能帮助大家。',
      }, '', activeLang),
    ]
  }
}

export async function clearMemory() {
  try {
    clearStoryCache()
    await clearStoryMemory()
    return {
      ok: true,
      message: '故事记忆已清空，下次可以重新开始新的故事岛冒险',
      timestamp: new Date().toISOString(),
    }
  } catch (error) {
    throw new AppError(error.message)
  }
}

export function getMemoryStats() {
  const latestMessage = getLatestStoryMessage()
  return {
    hasCache: !!latestMessage,
    lastMessage: latestMessage?.title || latestMessage?.text || null,
    timestamp: new Date().toISOString(),
  }
}

export default {
  clearMemory,
  generateBatch,
  generateMessage,
  generateStory,
  getMemoryStats,
  safetyCheck,
}
