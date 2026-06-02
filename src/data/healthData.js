export const TODAY_STATS = {
  score: 86,
  duration: '00:18:00',
  status: '安静专注',
  statusEn: 'Calm Focus',
  intensity: '温柔睡前',
  intensityEn: 'Gentle Bedtime',
  softSecs: 3,
  hardMin: 18,
  hardSec: 0,
  hardScore: 'A',
}

export const BAR_DATA = [
  { day: '周一', dayEn: 'Mon', heightPct: 40, label: '12m' },
  { day: '周二', dayEn: 'Tue', heightPct: 65, label: '20m' },
  { day: '周三', dayEn: 'Wed', heightPct: 52, label: '16m' },
  { day: '周四', dayEn: 'Thu', heightPct: 82, label: '24m' },
  { day: '周五', dayEn: 'Fri', heightPct: 45, label: '14m' },
  { day: '周六', dayEn: 'Sat', heightPct: 76, label: '22m' },
  { day: '今天', dayEn: 'Today', heightPct: 60, label: '18m', isToday: true },
]

export const DURATION_DETAIL = {
  days: BAR_DATA.map((item) => ({ ...item, duration: item.label, secs: Number.parseInt(item.label) * 60 || 0 })),
  avgDisplay: '17:30',
  targetDisplay: '15:00',
  targetNote: '每天 15 分钟亲子共读，有助于建立稳定阅读习惯',
  targetNoteEn: '15 minutes of daily co-reading helps build a steady reading habit.',
}

export const STATUS_DETAIL = {
  days: [
    { day: '周一', dayEn: 'Mon', status: '好奇', statusEn: 'Curious', color: 'text-[#4DA3FF]' },
    { day: '周二', dayEn: 'Tue', status: '专注', statusEn: 'Focused', color: 'text-[#5BBE7A]' },
    { day: '周三', dayEn: 'Wed', status: '快乐', statusEn: 'Happy', color: 'text-[#F5B84B]' },
    { day: '今天', dayEn: 'Today', status: '安静专注', statusEn: 'Calm Focus', color: 'text-[#A98BFF]', isToday: true },
  ],
  distribution: [
    { label: '专注', labelEn: 'Focused', count: 3, pct: 43, color: '#5BBE7A' },
    { label: '好奇', labelEn: 'Curious', count: 2, pct: 29, color: '#4DA3FF' },
    { label: '快乐', labelEn: 'Happy', count: 2, pct: 28, color: '#F5B84B' },
  ],
}

export const INTENSITY_DETAIL = {
  days: BAR_DATA.map((item, index) => ({ ...item, score: Math.min(5, index + 2), label: '适中', labelEn: 'Balanced' })),
  myAvg: 4.1,
  platformAvg: 3.4,
  note: '本周故事复杂度适中，可以加入一次复述练习',
  noteEn: 'Story complexity is balanced this week. Add one retelling activity.',
}

export const HARD_DETAIL = {
  days: BAR_DATA.map((item) => ({ ...item, softSecs: 0, hardMin: Number.parseInt(item.label) || 0, hardSec: 0, grade: 'A' })),
  trend: '本周连续阅读 6 天，睡前共读稳定提升',
  trendEn: 'Six-day reading streak this week; bedtime co-reading is improving.',
}

export const DIET_PLANS = [
  [
    { name: '睡前 15 分钟', nameEn: '15-minute bedtime read', benefit: '建立稳定共读节奏', benefitEn: 'Builds a steady co-reading rhythm.' },
    { name: '问题卡片', nameEn: 'Question cards', benefit: '训练表达与思考', benefitEn: 'Trains expression and thinking.' },
    { name: '角色声音', nameEn: 'Character voices', benefit: '提升故事参与感', benefitEn: 'Improves engagement.' },
    { name: '词语收藏', nameEn: 'Word collection', benefit: '积累表达素材', benefitEn: 'Builds vocabulary.' },
  ],
]

export const EXERCISE_PLANS = [
  [
    { name: '故事复述', nameEn: 'Story Retelling', plan: '每周 3 次，说出开头、经过、结尾', planEn: '3 times weekly: beginning, middle, ending' },
    { name: '亲子续编', nameEn: 'Family Continuation', plan: '周末一起续写 5 句话', planEn: 'Write 5 new lines together on weekends' },
    { name: '画故事地图', nameEn: 'Story Map', plan: '画出角色、地点和任务', planEn: 'Draw characters, places, and quests' },
  ],
]

export const VIBRATION_MODES = [
  { mode: '温柔朗读', modeEn: 'Gentle Read-Aloud', desc: '慢速、清晰、带停顿', descEn: 'Slow, clear narration with soft pauses' },
  { mode: '冒险讲述', modeEn: 'Adventure Narration', desc: '明亮、有节奏', descEn: 'Bright and rhythmic' },
  { mode: '科普伙伴', modeEn: 'Science Guide', desc: '清楚解释，鼓励提问', descEn: 'Clear explanations and questions' },
]

export const HEALTH_TIPS = [
  '睡前共读可以帮助孩子稳定情绪',
  '复述故事能训练表达和记忆',
  '每天 15 分钟比偶尔长时间更容易坚持',
  '让孩子选择角色下一步，可以提高参与感',
]

export const HEALTH_TIPS_EN = [
  'Bedtime reading can help children settle emotionally.',
  'Retelling stories trains expression and memory.',
  '15 minutes daily is easier to sustain than occasional long sessions.',
  'Letting children choose the next step increases engagement.',
]

export const THINKING_STEPS = [
  '分析本周阅读节奏...',
  '整理偏好故事主题...',
  '生成亲子共读建议...',
]

export const THINKING_STEPS_EN = [
  'Analyzing reading rhythm...',
  'Organizing favorite story themes...',
  'Generating co-reading tips...',
]

export function buildHealthPlanPayload(lang = 'zh') {
  const isEn = lang === 'en'
  return {
    lang: isEn ? 'en' : 'zh',
    todayStats: {
      ...TODAY_STATS,
      status: isEn ? TODAY_STATS.statusEn : TODAY_STATS.status,
      intensity: isEn ? TODAY_STATS.intensityEn : TODAY_STATS.intensity,
    },
    weeklyTrend: BAR_DATA.map((item) => ({
      ...item,
      day: isEn ? item.dayEn : item.day,
    })),
    detailSummary: {
      avgDuration: DURATION_DETAIL.avgDisplay,
      statusDistribution: STATUS_DETAIL.distribution
        .map((item) => `${isEn ? item.labelEn : item.label}${item.pct}%`)
        .join(isEn ? ', ' : '、'),
      myAvgIntensity: INTENSITY_DETAIL.myAvg,
      platformAvgIntensity: INTENSITY_DETAIL.platformAvg,
      hardTrend: isEn ? HARD_DETAIL.trendEn : HARD_DETAIL.trend,
    },
  }
}
