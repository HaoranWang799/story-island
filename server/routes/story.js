/**
 * server/routes/story.js — StoryPal API Routes
 */

import express from 'express'
import { handleDeleteMemory, handleGenerateStory, handlePostMessage } from '../controllers/storyController.js'

const router = express.Router()

router.post('/generate', handleGenerateStory)
router.post('/message', handlePostMessage)
router.delete('/memory', handleDeleteMemory)

export default router
