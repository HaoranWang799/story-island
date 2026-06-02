export const VIB_MODES = [
  { id: 'bedtime', label: '温柔睡前', labelEn: 'Gentle Bedtime', emoji: '🌙', duration: 1.1 },
  { id: 'adventure', label: '冒险讲述', labelEn: 'Adventure Narration', emoji: '🚀', duration: 0.75 },
  { id: 'science', label: '科普伙伴', labelEn: 'Science Guide', emoji: '🔎', duration: 0.9 },
]

export const PRESETS = [
  { id: 'calm', label: '安静', labelEn: 'Calm', emoji: '🌙', freq: 3, intens: 2, tight: 4 },
  { id: 'story', label: '讲述', labelEn: 'Story', emoji: '📚', freq: 5, intens: 5, tight: 5 },
  { id: 'quest', label: '探险', labelEn: 'Quest', emoji: '🚀', freq: 7, intens: 6, tight: 6 },
]

export const BAR_OFFSETS = [0, 0.08, 0.18, 0.12, 0.04, 0.16, 0.06, 0.22, 0.10, 0.02]
export const TOTAL_SECONDS = 480

export const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]

export const formatTime = (secs) => {
  const m = Math.floor(secs / 60).toString().padStart(2, '0')
  const s = Math.floor(secs % 60).toString().padStart(2, '0')
  return `${m}:${s}`
}

export const generateHearts = (count = 30) =>
  Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${Math.random() * 96 + 2}%`,
    dur: `${2.5 + Math.random() * 2}s`,
    delay: `${Math.random() * 1.5}s`,
    size: `${1.2 + Math.random() * 1.2}rem`,
  }))
