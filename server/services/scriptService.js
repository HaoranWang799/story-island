/**
 * server/services/scriptService.js — legacy script API, now story generation
 */

import { generateStory } from './storyService.js'
import { textToSpeech } from '../providers/fishAudioProvider.js'

function storyToLegacyCharacter(story) {
  return {
    name: String(story?.title || '故事伙伴').trim().slice(0, 24),
    personalityTag: `${story?.ageRange || '7-12'} / ${story?.mood || '温暖'}`,
    openingLine: String(story?.text || '让我们开始一个安全又有趣的故事吧。').trim().slice(0, 2000),
    gradient: 'from-[#BDEBFF] to-[#FFF2B8]',
    story,
  }
}

export async function generateScriptText(prompt, apiKeyOverride = '') {
  console.log(`📚 [ScriptService] 生成适龄故事，prompt: "${String(prompt).slice(0, 30)}…"`)
  const story = await generateStory({
    topic: prompt,
    ageRange: '7-12',
    mood: '温暖',
    mode: 'legacy-script-text',
  }, apiKeyOverride)
  return { character: storyToLegacyCharacter(story), story }
}

export async function generateScriptAudio(openingLine, apiKeyOverride = '') {
  let audioBase64 = null
  try {
    audioBase64 = await textToSpeech(openingLine, apiKeyOverride)
  } catch (err) {
    console.warn(`⚠️ [ScriptService] TTS 失败，降级为无音频: ${err.message}`)
  }
  return { audioBase64 }
}

export async function generateScript(prompt, apiKeyOverride = '') {
  const result = await generateScriptText(prompt, apiKeyOverride)
  const audio = await generateScriptAudio(result.character.openingLine)
  return {
    ...result,
    audioBase64: audio.audioBase64,
  }
}
