/**
 * server/controllers/loverController.js — legacy compatibility controller
 *
 * 负责：
 * 1. 接收 HTTP 请求
 * 2. 调用 service 处理业务逻辑
 * 3. 返回格式化的响应
 */

import { generateMessage, generateBatch, clearMemory } from '../services/loverService.js'

function resolveLang(req) {
  const body = req.body || {}
  const raw = body.lang || body.context?.lang
  return raw === 'en' ? 'en' : 'zh'
}

/**
 * POST /api/lover/message
 * 旧路径兼容：返回儿童安全故事伙伴消息
 */
export async function handlePostMessage(req, res, next) {
  try {
    const { text, message, forceRefresh, context } = req.body || {}
    const apiKeyOverride = String(req.headers['x-grok-api-key'] || '').trim()
    const lang = resolveLang(req)
    const scopedContext = {
      ...(context || {}),
      lang,
    }

    const result = await generateMessage(typeof text === 'string' ? text : (message || ''), forceRefresh || false, scopedContext, apiKeyOverride)

    res.json({
      ok: true,
      data: result,
    })
  } catch (error) {
    next(error)
  }
}

/**
 * POST /api/lover/batch
 * 旧路径兼容：批量生成故事灵感
 */
export async function handlePostBatch(req, res, next) {
  try {
    const apiKeyOverride = String(req.headers['x-grok-api-key'] || '').trim()
    const items = await generateBatch(apiKeyOverride, { lang: resolveLang(req) })
    res.json({
      ok: true,
      data: items,
    })
  } catch (error) {
    next(error)
  }
}

/**
 * DELETE /api/lover/memory
 * 旧路径兼容：清空故事记忆
 */
export async function handleDeleteMemory(req, res, next) {
  try {
    const result = await clearMemory()

    res.json({
      ok: true,
      data: result,
    })
  } catch (error) {
    next(error)
  }
}

export default {
  handlePostMessage,
  handlePostBatch,
  handleDeleteMemory,
}
