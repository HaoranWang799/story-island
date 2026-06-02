/**
 * Legacy service wrapper for StoryPal.
 */

import { generateMessage } from '../services/storyService.js'

async function createLoverMessageResponse({
  context = {},
  forceRefresh = false,
  apiKeyOverride = '',
}) {
  const result = await generateMessage('', forceRefresh, context, apiKeyOverride)
  return {
    ...result,
    source: result.provider || 'storypal',
    model: process.env.GROK_MODEL || 'storypal',
    aiError: result.error || '',
  }
}

export { createLoverMessageResponse }
