/**
 * server/routes/lover.js — legacy compatibility routes for StoryPal
 *
 * 路由定义，分发到 controller
 */

import express from 'express'
import { handlePostMessage, handlePostBatch, handleDeleteMemory } from '../controllers/loverController.js'

const router = express.Router()

/**
 * POST /api/lover/message
 * Legacy path, now returns child-safe StoryPal messages.
 */
router.post('/message', handlePostMessage)

/**
 * POST /api/lover/batch
 * Legacy path, now returns child-safe StoryPal story starters.
 */
router.post('/batch', handlePostBatch)

/**
 * DELETE /api/lover/memory
 * Legacy path, now clears StoryPal memory.
 */
router.delete('/memory', handleDeleteMemory)

export default router
