/**
 * Legacy memory wrapper for StoryPal.
 */

import { clearStoryMemory, getStoryMemoryContext, rememberStoryMessage } from '../story/memory.js'

async function getLoverMemoryContext() {
  return getStoryMemoryContext()
}

async function rememberLoverMessage(message) {
  return rememberStoryMessage(message)
}

async function clearLoverMemory() {
  return clearStoryMemory()
}

export { clearLoverMemory, getLoverMemoryContext, rememberLoverMessage }
