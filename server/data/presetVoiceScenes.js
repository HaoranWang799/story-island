export const PRESET_VOICE_SCENES = [
  {
    id: 'bedtime_01',
    category: 'bedtime',
    role: '小兔邮差',
    roleEn: 'Bunny Mailer',
    text: '月亮船送来一封给森林朋友的晚安信',
    textEn: 'The moon boat brings a goodnight letter for forest friends',
    title: '月亮船和小兔邮差',
    titleEn: 'The Moon Boat and the Bunny Mailer',
    charId: 'bunny',
    sceneId: 'moon-forest',
    coverEmoji: '🐰',
    gradient: 'from-[#BDEBFF] to-[#FFF2B8]',
  },
  {
    id: 'space_01',
    category: 'space',
    role: '小火箭',
    roleEn: 'Little Rocket',
    text: '小火箭带着星星地图出发去寻找蓝月亮',
    textEn: 'A little rocket follows a star map to find the blue moon',
    title: '小火箭和蓝月亮',
    titleEn: 'The Little Rocket and the Blue Moon',
    charId: 'rocket',
    sceneId: 'space',
    coverEmoji: '🚀',
    gradient: 'from-[#C8D9FF] to-[#BDEBFF]',
  },
  {
    id: 'forest_01',
    category: 'forest',
    role: '小松鼠',
    roleEn: 'Little Squirrel',
    text: '森林朋友一起画出安全回家的地图',
    textEn: 'Forest friends draw a safe map home together',
    title: '森林地图日',
    titleEn: 'Forest Map Day',
    charId: 'squirrel',
    sceneId: 'forest',
    coverEmoji: '🌲',
    gradient: 'from-[#DFF7C4] to-[#BDEBFF]',
  },
  {
    id: 'ocean_01',
    category: 'science',
    role: '海龟老师',
    roleEn: 'Turtle Teacher',
    text: '海龟老师带大家认识会发光的海底小生物',
    textEn: 'Turtle Teacher introduces tiny glowing ocean creatures',
    title: '会发光的海底朋友',
    titleEn: 'Glowing Friends Under the Sea',
    charId: 'turtle',
    sceneId: 'ocean',
    coverEmoji: '🐢',
    gradient: 'from-[#BDEBFF] to-[#C8D9FF]',
  },
]

const PRESET_COVER_IMAGES = {}

export function getPresetVoiceScene(presetId) {
  const scene = PRESET_VOICE_SCENES.find((item) => item.id === presetId)
  if (!scene) return null
  return {
    ...scene,
    ...(PRESET_COVER_IMAGES[presetId] || {}),
  }
}
