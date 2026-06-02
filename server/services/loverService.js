/**
 * server/services/loverService.js — compatibility wrapper
 *
 * The product has been refactored to StoryPal. Old imports are kept alive,
 * but all generation now uses the child-safe story service.
 */

import {
  clearMemory,
  generateBatch,
  generateMessage,
  generateStory,
  getMemoryStats,
  safetyCheck,
} from './storyService.js'

export {
  clearMemory,
  generateBatch,
  generateMessage,
  generateStory,
  getMemoryStats,
  safetyCheck,
}

export default {
  clearMemory,
  generateBatch,
  generateMessage,
  generateStory,
  getMemoryStats,
  safetyCheck,
}
