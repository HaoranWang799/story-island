/**
 * Legacy cache wrapper for StoryPal.
 */

import {
  clearStoryCache,
  getCachedStoryMessage,
  getLatestStoryMessage,
  setCachedStoryMessage,
} from '../story/cache.js'

function getCachedLoverMessage(ttlMs, lang = 'zh') {
  return getCachedStoryMessage(ttlMs, lang)
}

function setCachedLoverMessage(message, lang = message?.lang || 'zh') {
  return setCachedStoryMessage(message, lang)
}

function getLatestLoverMessage(lang = 'zh') {
  return getLatestStoryMessage(lang)
}

function isLoverRefreshRunning() {
  return false
}

function setLoverRefreshRunning() {}

function clearLoverCache() {
  return clearStoryCache()
}

export {
  clearLoverCache,
  getCachedLoverMessage,
  getLatestLoverMessage,
  isLoverRefreshRunning,
  setCachedLoverMessage,
  setLoverRefreshRunning,
}
