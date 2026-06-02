/**
 * src/api/healthPlan.js — 阅读成长计划 API
 */

import { seedPlans } from '../data/seedPlans'
import { post, withRetry } from './client'

const EN_LOCAL_FALLBACK_PLAN = {
  summary: 'Keep a calm reading rhythm this week and add one simple story retelling activity.',
  dietFocus: 'Reading Rhythm',
  dietSuggestions: [
    { name: '15-minute bedtime read', benefit: 'Builds a predictable co-reading habit.' },
    { name: 'Question card', benefit: 'Encourages children to explain choices.' },
    { name: 'Character voices', benefit: 'Makes stories easier to remember.' },
    { name: 'Quiet corner', benefit: 'Reduces distractions and supports focus.' },
  ],
  exerciseSuggestions: [
    { name: 'Story retelling', plan: '3 times weekly: beginning, middle, ending', reason: 'Builds narrative memory.' },
    { name: 'Word collection', plan: 'Pick 2 favorite words each day', reason: 'Grows expressive vocabulary.' },
    { name: 'Family continuation', plan: 'Write 5 new lines together on weekends', reason: 'Builds imagination and cooperation.' },
  ],
  vibrationSuggestion: {
    mode: 'Gentle Read-Aloud',
    desc: 'Slow, clear narration with soft pauses.',
    reason: 'Best for bedtime and parent-child reading.',
  },
}

function resolveLang(lang) {
  return lang === 'en' ? 'en' : 'zh'
}

function buildCompatibleHealthPayload(payload = {}) {
  const todayStats = payload.todayStats || {}
  const weeklyTrend = Array.isArray(payload.weeklyTrend) ? payload.weeklyTrend : []
  const detailSummary = payload.detailSummary || {}

  return {
    ...payload,
    todayStats,
    weeklyTrend,
    detailSummary,
    barData: weeklyTrend,
    durationDetail: { avgDuration: detailSummary.avgDuration || todayStats.duration || '' },
    statusDetail: { distribution: detailSummary.statusDistribution || '' },
    intensityDetail: { myAvgIntensity: detailSummary.myAvgIntensity || '' },
    hardDetail: { trend: detailSummary.hardTrend || '' },
  }
}

function buildLocalFallbackPlan(errorMessage = '', lang = 'zh') {
  const activeLang = resolveLang(lang)
  const sourcePlan = activeLang === 'en'
    ? EN_LOCAL_FALLBACK_PLAN
    : (seedPlans[Math.floor(Math.random() * seedPlans.length)] || seedPlans[0])

  return {
    summary: sourcePlan.summary,
    dietFocus: sourcePlan.dietFocus || (activeLang === 'en' ? 'Reading Rhythm' : '阅读节奏'),
    dietSuggestions: sourcePlan.dietSuggestions || [],
    exerciseSuggestions: sourcePlan.exerciseSuggestions || [],
    nextVibrationMode: {
      mode: sourcePlan.vibrationSuggestion?.mode || (activeLang === 'en' ? 'Gentle Read-Aloud' : '温柔朗读'),
      desc: sourcePlan.vibrationSuggestion?.desc || (activeLang === 'en' ? 'Slow narration with pauses' : '慢速、清晰、带停顿'),
      reason: sourcePlan.vibrationSuggestion?.reason || (activeLang === 'en' ? 'Best for bedtime reading' : '适合睡前故事和亲子共读'),
    },
    provider: 'fallback',
    fallback: true,
    timestamp: new Date().toISOString(),
    error: errorMessage,
    lang: activeLang,
  }
}

function normalizeServerPlan(serverData = {}, lang = 'zh') {
  const activeLang = resolveLang(serverData.lang || lang)
  return {
    summary: serverData.summary || (activeLang === 'en' ? EN_LOCAL_FALLBACK_PLAN.summary : seedPlans[0].summary),
    dietFocus: serverData.dietFocus || (activeLang === 'en' ? 'Reading Rhythm' : '阅读节奏'),
    dietSuggestions: serverData.dietSuggestions || [],
    exerciseSuggestions: serverData.exerciseSuggestions || [],
    nextVibrationMode: serverData.nextVibrationMode || serverData.vibrationSuggestion || {
      mode: activeLang === 'en' ? 'Gentle Read-Aloud' : '温柔朗读',
      desc: activeLang === 'en' ? 'Slow narration with pauses' : '慢速、清晰、带停顿',
      reason: activeLang === 'en' ? 'Best for bedtime reading' : '适合睡前故事和亲子共读',
    },
    provider: serverData.provider || serverData._provider || 'fallback',
    fallback: Boolean(serverData.fallback ?? serverData._fallback),
    timestamp: serverData.timestamp || new Date().toISOString(),
    error: serverData.error || '',
    lang: activeLang,
  }
}

export async function fetchHealthPlan(payload = {}) {
  const activeLang = resolveLang(payload.lang)

  try {
    const response = await post('/api/health/plan', buildCompatibleHealthPayload(payload), {
      ...withRetry(2),
      timeout: 15000,
    })

    const responseData = response?.data || response
    if (!response?.ok || !responseData) {
      throw new Error(response?.error?.message || '阅读成长计划接口返回无效')
    }

    return normalizeServerPlan(responseData, activeLang)
  } catch (error) {
    return buildLocalFallbackPlan(error.message, activeLang)
  }
}

export default {
  fetchHealthPlan,
}
