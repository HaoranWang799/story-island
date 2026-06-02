/**
 * server/services/healthService.js — Reading growth service
 */

import { callProviderWithFallback } from '../providers/providerFactory.js'
import { PROVIDER_CONFIG } from '../config/providers.js'
import { ValidationError } from '../config/errors.js'

const READING_PLAN_SYSTEM_PROMPT_ZH = `你是“小小故事岛 / StoryPal”的阅读成长教练。

请根据亲子共读、阅读时长、故事主题偏好等数据，生成适合儿童和青少年的阅读成长建议。

输出必须是严格 JSON：
{
  "summary": "一句到两句阅读成长总结",
  "dietFocus": "阅读策略标题",
  "dietSuggestions": [
    {"name":"阅读习惯或共读方法","benefit":"具体帮助"}
  ],
  "exerciseSuggestions": [
    {"name":"故事活动","plan":"怎么做","reason":"为什么推荐"}
  ],
  "nextVibrationMode": {
    "mode": "朗读模式名",
    "desc": "朗读节奏说明",
    "reason": "推荐原因"
  }
}

限制：
- dietSuggestions 固定 4 条
- exerciseSuggestions 固定 3 条
- 内容必须儿童安全，不涉及成人、暧昧、色情、暴力、血腥、恐怖、赌博、毒品、自残
- 只输出 JSON。`

const READING_PLAN_SYSTEM_PROMPT_EN = `You are StoryPal's reading growth coach.

Create a child-safe reading growth plan from reading duration, parent-child reading, and story preferences.

Return strict JSON only:
{
  "summary": "one to two sentence reading growth summary",
  "dietFocus": "reading strategy title",
  "dietSuggestions": [
    {"name":"reading habit or co-reading method","benefit":"specific benefit"}
  ],
  "exerciseSuggestions": [
    {"name":"story activity","plan":"how to do it","reason":"why it is recommended"}
  ],
  "nextVibrationMode": {
    "mode": "read-aloud mode",
    "desc": "narration rhythm description",
    "reason": "recommendation reason"
  }
}

Limits:
- dietSuggestions must contain exactly 4 items
- exerciseSuggestions must contain exactly 3 items
- content must be child-safe
- output JSON only.`

function resolveLang(lang) {
  return lang === 'en' ? 'en' : 'zh'
}

function getSystemPrompt(lang) {
  return resolveLang(lang) === 'en' ? READING_PLAN_SYSTEM_PROMPT_EN : READING_PLAN_SYSTEM_PROMPT_ZH
}

function buildUserPrompt(payload = {}) {
  const activeLang = resolveLang(payload.lang)
  const todayStats = payload.todayStats || {}
  const weeklyTrend = Array.isArray(payload.weeklyTrend) ? payload.weeklyTrend : []
  const detailSummary = payload.detailSummary || {}

  if (activeLang === 'en') {
    return `Create a reading growth plan.
Today's reading: ${todayStats.duration || 'unknown'}
Reading score: ${todayStats.score ?? 'unknown'}
Favorite mood/theme: ${todayStats.status || todayStats.intensity || 'unknown'}
Weekly trend: ${weeklyTrend.map((item) => `${item.dayEn || item.day}:${item.label || item.heightPct || '-'}`).join('; ') || 'none'}
Summary: ${JSON.stringify(detailSummary)}
Make the advice practical for ages 3-16, parent-child reading, bedtime stories, and interactive storytelling.`
  }

  return `请生成阅读成长建议。
今日阅读时长：${todayStats.duration || '未知'}
阅读成长分：${todayStats.score ?? '未知'}
偏好主题/状态：${todayStats.status || todayStats.intensity || '未知'}
近 7 天趋势：${weeklyTrend.map((item) => `${item.day || item.dayEn}:${item.label || item.heightPct || '-'}`).join('；') || '暂无'}
补充摘要：${JSON.stringify(detailSummary)}
建议要适合 3-16 岁、亲子共读、睡前故事和互动讲故事。`
}

function normalizePlan(result, lang = 'zh') {
  const activeLang = resolveLang(lang)
  return {
    summary: String(result?.summary || (activeLang === 'en'
      ? 'Keep a calm reading rhythm and add one small story activity this week.'
      : '继续保持稳定阅读节奏，本周加入一个小小的故事活动。')).trim(),
    dietFocus: String(result?.dietFocus || (activeLang === 'en' ? 'Reading Rhythm' : '阅读节奏')).trim(),
    dietSuggestions: Array.isArray(result?.dietSuggestions) ? result.dietSuggestions.slice(0, 4) : [],
    exerciseSuggestions: Array.isArray(result?.exerciseSuggestions) ? result.exerciseSuggestions.slice(0, 3) : [],
    nextVibrationMode: {
      mode: String(result?.nextVibrationMode?.mode || (activeLang === 'en' ? 'Gentle Read-Aloud' : '温柔朗读')).trim(),
      desc: String(result?.nextVibrationMode?.desc || (activeLang === 'en' ? 'Slow and clear narration with soft pauses' : '慢速、清晰、带停顿的讲述节奏')).trim(),
      reason: String(result?.nextVibrationMode?.reason || (activeLang === 'en' ? 'Good for bedtime and co-reading' : '适合睡前故事和亲子共读')).trim(),
    },
    provider: result?.provider || 'fallback',
    fallback: Boolean(result?.fallback),
    timestamp: result?.timestamp || new Date().toISOString(),
    error: result?.fallbackError || '',
    lang: activeLang,
  }
}

function validatePlanPayload(payload) {
  if (!payload || typeof payload !== 'object') {
    throw new ValidationError('payload 必须是对象')
  }
  return true
}

export async function generateHealthPlan(payload, apiKeyOverride = '') {
  validatePlanPayload(payload)
  const activeLang = resolveLang(payload.lang)
  const config = PROVIDER_CONFIG.health
  const promptPayload = {
    systemPrompt: getSystemPrompt(activeLang),
    userPrompt: buildUserPrompt({ ...payload, lang: activeLang }),
    lang: activeLang,
    temperature: 0.72,
    maxTokens: 700,
    timeoutMs: config.timeouts.primary,
  }

  const result = await callProviderWithFallback(
    config.primary,
    config.fallback,
    'generateHealthPlan',
    [promptPayload, apiKeyOverride],
    {
      primaryTimeout: config.timeouts.primary,
      fallbackTimeout: config.timeouts.fallback,
    }
  )

  return normalizePlan(result, activeLang)
}

export async function getTodayHealthScore(stats) {
  if (!stats || typeof stats !== 'object') {
    throw new ValidationError('stats 必须是对象')
  }

  const minutes = Number(stats.readingMinutes || stats.minutes || 0)
  const books = Number(stats.books || 0)
  const score = Math.min(100, Math.round(minutes * 2 + books * 8))

  return {
    score,
    details: {
      readingMinutes: minutes,
      books,
    },
    timestamp: new Date().toISOString(),
  }
}

export default {
  generateHealthPlan,
  getTodayHealthScore,
}
