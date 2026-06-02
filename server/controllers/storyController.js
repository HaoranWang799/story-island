/**
 * server/controllers/storyController.js — StoryPal API 控制器
 */

import { clearMemory, generateMessage, generateStory } from '../services/storyService.js'

function resolveLang(req) {
  const body = req.body || {}
  const raw = body.lang || body.context?.lang
  return raw === 'en' ? 'en' : 'zh'
}

export async function handleGenerateStory(req, res, next) {
  try {
    const apiKeyOverride = String(req.headers['x-grok-api-key'] || '').trim()
    const body = req.body || {}
    const result = await generateStory({
      ...body,
      topic: body.topic || body.prompt || body.text || body.message,
      lang: resolveLang(req),
    }, apiKeyOverride)

    res.json({ ok: true, data: result })
  } catch (error) {
    next(error)
  }
}

export async function handlePostMessage(req, res, next) {
  try {
    const { text, message, forceRefresh, context } = req.body || {}
    const apiKeyOverride = String(req.headers['x-grok-api-key'] || '').trim()
    const lang = resolveLang(req)
    const scopedContext = {
      ...(context || {}),
      lang,
    }

    const result = await generateMessage(
      typeof text === 'string' ? text : (message || ''),
      Boolean(forceRefresh),
      scopedContext,
      apiKeyOverride
    )

    res.json({ ok: true, data: result })
  } catch (error) {
    next(error)
  }
}

export async function handleDeleteMemory(_req, res, next) {
  try {
    const result = await clearMemory()
    res.json({ ok: true, data: result })
  } catch (error) {
    next(error)
  }
}

export default {
  handleDeleteMemory,
  handleGenerateStory,
  handlePostMessage,
}
