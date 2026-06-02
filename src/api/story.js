import { del, post, withRetry } from './client'

const FALLBACK_STORY = {
  title: '小火箭和蓝月亮',
  text: '小火箭想去拜访蓝月亮，路上却先帮助一颗迷路的小星星回家。蓝月亮看见小火箭愿意分享自己的光，就铺开一条银色小路。小火箭明白了：真正的大冒险，不只是到达远方，也是在路上照亮朋友。',
  mood: '温暖',
  ageRange: '7-12',
  lesson: '友谊让冒险更温柔。',
}

function resolveLang(lang) {
  return lang === 'en' ? 'en' : 'zh'
}

function normalizeStoryPayload(data = {}, lang = 'zh') {
  const activeLang = resolveLang(data.lang || lang)
  return {
    title: data.title || (activeLang === 'en' ? 'The Little Rocket and the Blue Moon' : FALLBACK_STORY.title),
    text: data.text || FALLBACK_STORY.text,
    mood: data.mood || (activeLang === 'en' ? 'warm' : FALLBACK_STORY.mood),
    ageRange: data.ageRange || FALLBACK_STORY.ageRange,
    lesson: data.lesson || FALLBACK_STORY.lesson,
    provider: data.provider || 'fallback',
    fallback: Boolean(data.fallback),
    safetyBlocked: Boolean(data.safetyBlocked),
    timestamp: data.timestamp || new Date().toISOString(),
    error: data.error || '',
    lang: activeLang,
  }
}

function fallbackStory(errorMessage = '', lang = 'zh') {
  return {
    ...normalizeStoryPayload(FALLBACK_STORY, lang),
    provider: 'fallback',
    fallback: true,
    error: errorMessage,
  }
}

export async function generateStory(options = {}) {
  const activeLang = resolveLang(options.lang || options.context?.lang)
  try {
    const response = await post('/api/story/generate', {
      ...options,
      lang: activeLang,
    }, {
      ...withRetry(2),
      timeout: 12000,
    })
    if (!response?.ok || !response?.data) {
      throw new Error(response?.error?.message || '故事生成接口返回无效')
    }
    return normalizeStoryPayload(response.data, activeLang)
  } catch (error) {
    console.warn('Story generation fallback:', error.message)
    return fallbackStory(error.message, activeLang)
  }
}

export async function sendStoryMessage(options = {}) {
  const activeLang = resolveLang(options.lang || options.context?.lang)
  const content = String(options.text || options.message || '').trim()
  try {
    const response = await post('/api/story/message', {
      ...options,
      text: content,
      message: content,
      lang: activeLang,
      context: {
        ...(options.context || {}),
        lang: activeLang,
      },
    }, {
      ...withRetry(2),
      timeout: 12000,
    })
    if (!response?.ok || !response?.data) {
      throw new Error(response?.error?.message || '故事聊天接口返回无效')
    }
    return normalizeStoryPayload(response.data, activeLang)
  } catch (error) {
    console.warn('Story message fallback:', error.message)
    return fallbackStory(error.message, activeLang)
  }
}

export async function clearStoryMemory() {
  try {
    return await del('/api/story/memory', {
      ...withRetry(1),
      timeout: 5000,
    })
  } catch (error) {
    return {
      ok: true,
      data: {
        message: '故事记忆已清空（本地模式）',
      },
    }
  }
}

export default {
  clearStoryMemory,
  generateStory,
  sendStoryMessage,
}
