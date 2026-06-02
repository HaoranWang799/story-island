/**
 * server/providers/grokProvider.js — Grok AI provider
 */

import { generateStructuredJson } from '../ai/grok.js'

function clampText(value, max = 220) {
  return String(value || '').trim().slice(0, max)
}

function normalizeStoryMood(value, lang = 'zh') {
  const raw = String(value || '').trim().toLowerCase()
  if (lang === 'en') {
    const allowed = ['warm', 'adventurous', 'curious', 'happy']
    const map = { adventure: 'adventurous', gentle: 'warm', joyful: 'happy' }
    return allowed.includes(raw) ? raw : (map[raw] || 'warm')
  }
  const map = {
    warm: '温暖',
    gentle: '温暖',
    adventure: '冒险',
    adventurous: '冒险',
    curious: '好奇',
    happy: '快乐',
    joyful: '快乐',
  }
  return ['温暖', '冒险', '好奇', '快乐'].includes(value) ? value : (map[raw] || '温暖')
}

function normalizeAgeRange(value) {
  const ageRange = String(value || '').trim()
  return ['3-6', '7-12', '13-16'].includes(ageRange) ? ageRange : '7-12'
}

export async function generateStory(promptPayload, apiKeyOverride = '') {
  try {
    console.log('🔄 [GrokProvider] 生成儿童安全故事...')
    const activeLang = promptPayload?.lang === 'en' ? 'en' : 'zh'
    const result = await generateStructuredJson({
      ...promptPayload,
      apiKeyOverride,
    })

    return {
      title: clampText(result.title, 80),
      text: clampText(result.text, 2400),
      mood: normalizeStoryMood(result.mood, activeLang),
      ageRange: normalizeAgeRange(result.ageRange),
      lesson: clampText(result.lesson, 160),
      lang: activeLang,
    }
  } catch (error) {
    console.error('❌ [GrokProvider] 故事生成失败:', error.message)
    throw error
  }
}

export async function generateLoverMessage(promptPayload, apiKeyOverride = '') {
  return generateStory(promptPayload, apiKeyOverride)
}

export async function generateHealthPlan(promptPayload, apiKeyOverride = '') {
  try {
    console.log('🔄 [GrokProvider] 生成阅读成长计划...')
    const activeLang = promptPayload?.lang === 'en' ? 'en' : 'zh'
    const result = await generateStructuredJson({
      ...promptPayload,
      apiKeyOverride,
    })

    return {
      summary: clampText(result.summary, 280),
      dietFocus: clampText(result.dietFocus || (activeLang === 'en' ? 'Reading Rhythm' : '阅读节奏'), 40),
      dietSuggestions: Array.isArray(result.dietSuggestions)
        ? result.dietSuggestions.slice(0, 4).map((item) => ({
            name: clampText(item?.name, 28),
            benefit: clampText(item?.benefit, 100),
          })).filter((item) => item.name && item.benefit)
        : [],
      exerciseSuggestions: Array.isArray(result.exerciseSuggestions)
        ? result.exerciseSuggestions.slice(0, 3).map((item) => ({
            name: clampText(item?.name, 28),
            plan: clampText(item?.plan, 90),
            reason: clampText(item?.reason, 100),
          })).filter((item) => item.name && item.plan)
        : [],
      nextVibrationMode: {
        mode: clampText(result.nextVibrationMode?.mode || (activeLang === 'en' ? 'Gentle Read-Aloud' : '温柔朗读'), 28),
        desc: clampText(result.nextVibrationMode?.desc || (activeLang === 'en' ? 'Slow, clear narration with soft pauses' : '慢速、清晰、带停顿的讲述节奏'), 100),
        reason: clampText(result.nextVibrationMode?.reason || (activeLang === 'en' ? 'Best for bedtime reading' : '适合睡前故事和亲子共读'), 100),
      },
      lang: activeLang,
    }
  } catch (error) {
    console.error('❌ [GrokProvider] 阅读成长计划失败:', error.message)
    throw error
  }
}

export async function getCommunityPosts(tab, page, limit) {
  const { getPostsByTab } = await import('../data/communityData.js')
  return {
    ...getPostsByTab(tab, page, limit),
    _provider: 'grok',
  }
}

export const grokProvider = {
  generateStory,
  generateLoverMessage,
  generateHealthPlan,
  getCommunityPosts,
}

export default grokProvider
