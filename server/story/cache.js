const storyCache = {
  latestByLang: {},
}

function resolveLang(lang) {
  return lang === 'en' ? 'en' : 'zh'
}

export function getCachedStoryMessage(ttlMs, lang = 'zh') {
  const entry = storyCache.latestByLang[resolveLang(lang)]
  if (!entry?.message) return null
  if (Date.now() - entry.latestAt >= ttlMs) return null
  return entry.message
}

export function setCachedStoryMessage(message, lang = message?.lang || 'zh') {
  const activeLang = resolveLang(lang)
  storyCache.latestByLang[activeLang] = {
    message: { ...message, lang: activeLang },
    latestAt: Date.now(),
  }
}

export function getLatestStoryMessage(lang = 'zh') {
  return storyCache.latestByLang[resolveLang(lang)]?.message || null
}

export function clearStoryCache() {
  storyCache.latestByLang = {}
}
