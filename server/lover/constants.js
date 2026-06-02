const FALLBACK_MESSAGES = [
  { text: '今晚想听动物朋友、太空冒险，还是魔法森林？', mood: '温暖' },
  { text: '小火箭遇到迷路星星时，会先停下来听它说话。', mood: '冒险' },
  { text: '海龟老师说，好奇心是最好的潜水艇。', mood: '好奇' },
  { text: '月亮船把晚安信送到每一片树叶上。', mood: '温暖' },
]

function getRandomFallbackMessage() {
  return FALLBACK_MESSAGES[Math.floor(Math.random() * FALLBACK_MESSAGES.length)]
}

function getFallbackMessageExcluding(excludedText = '') {
  const candidates = FALLBACK_MESSAGES.filter((item) => item.text !== excludedText)
  if (candidates.length === 0) return getRandomFallbackMessage()
  return candidates[Math.floor(Math.random() * candidates.length)]
}

export { FALLBACK_MESSAGES, getFallbackMessageExcluding, getRandomFallbackMessage }
