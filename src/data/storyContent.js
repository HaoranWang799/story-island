export const AGE_RANGES = [
  { id: '3-6', label: '3-6 岁', labelEn: 'Ages 3-6', desc: '短句、温柔、适合睡前', descEn: 'Short, gentle bedtime stories' },
  { id: '7-12', label: '7-12 岁', labelEn: 'Ages 7-12', desc: '冒险、友谊、科普探索', descEn: 'Adventure, friendship, science' },
  { id: '13-16', label: '13-16 岁', labelEn: 'Ages 13-16', desc: '成长、选择、想象力', descEn: 'Growth, choices, imagination' },
]

export const STORY_CATEGORIES = [
  { id: 'animals', icon: '🐰', title: '动物朋友', titleEn: 'Animal Friends', color: '#DFF7C4' },
  { id: 'space', icon: '🚀', title: '太空冒险', titleEn: 'Space Adventure', color: '#C8D9FF' },
  { id: 'forest', icon: '🌲', title: '森林探险', titleEn: 'Forest Quest', color: '#DFF7C4' },
  { id: 'ocean', icon: '🐠', title: '海底世界', titleEn: 'Undersea World', color: '#BDEBFF' },
  { id: 'science', icon: '🔎', title: '科普百科', titleEn: 'Science Facts', color: '#FFF2B8' },
  { id: 'idiom', icon: '📜', title: '成语故事', titleEn: 'Idiom Tales', color: '#E8D8FF' },
  { id: 'bedtime', icon: '🌙', title: '睡前故事', titleEn: 'Bedtime', color: '#C8D9FF' },
  { id: 'emotion', icon: '🌈', title: '情绪管理', titleEn: 'Emotion Skills', color: '#FFE1D5' },
]

export const TODAY_STORY = {
  title: '小火箭和蓝月亮',
  titleEn: 'The Little Rocket and the Blue Moon',
  text: '小火箭想去拜访蓝月亮，路上却先帮助一颗迷路的小星星回家。',
  textEn: 'A little rocket visits the blue moon and first helps a lost star find home.',
  mood: '温暖',
  ageRange: '7-12',
  lesson: '友谊让冒险更温柔。',
  emoji: '🚀',
}

export const FEATURED_STORIES = [
  { id: 'moon-bunny', icon: '🐰', title: '月亮船和小兔邮差', ageRange: '3-6', tag: '睡前故事', lesson: '合作' },
  { id: 'rocket-pack', icon: '🚀', title: '会唱歌的火箭背包', ageRange: '7-12', tag: '太空冒险', lesson: '勇气' },
  { id: 'forest-map', icon: '🌲', title: '森林地图日', ageRange: '7-12', tag: '森林探险', lesson: '责任' },
  { id: 'sea-glow', icon: '🐠', title: '会发光的海底朋友', ageRange: '7-12', tag: '科普百科', lesson: '好奇心' },
]

export const STORY_PROMPTS = [
  '一只小兔和月亮船的睡前故事',
  '小朋友和火箭背包去太空找星星',
  '森林里的朋友一起解决迷路问题',
  '海底小探险队认识会发光的生物',
  '用成语“守株待兔”讲一个努力的故事',
  '讲一个学会表达生气情绪的故事',
]

export const CHAT_STARTERS = [
  '帮我把小兔变成故事主角',
  '我们来演一段森林探险吧',
  '给我三个睡前故事开头',
  '这个角色为什么要诚实？',
]

export const COMMUNITY_POSTS = [
  { id: 1, avatar: '🌙', name: '星星妈妈', title: '今晚的睡前故事很安静', content: '孩子听完月亮船后，主动说“朋友可以一起想办法”。', tags: ['睡前故事', '亲子共读'], likes: 128 },
  { id: 2, avatar: '🚀', name: '小航天员', title: '太空冒险续写', content: '我们给火箭背包加了一句口号：带着善意出发。', tags: ['太空冒险', '勇气'], likes: 96 },
  { id: 3, avatar: '🐠', name: '蓝鲸画室', title: '海底科普封面', content: '小丑鱼、海龟和浮游生物一起探索珊瑚礁。', tags: ['海底世界', '科普'], likes: 203 },
]

export const READING_STATS = {
  score: 86,
  minutesToday: 18,
  storiesThisWeek: 9,
  favoriteTheme: '太空冒险',
  streakDays: 6,
  weekly: [
    { day: '一', minutes: 12 },
    { day: '二', minutes: 20 },
    { day: '三', minutes: 16 },
    { day: '四', minutes: 24 },
    { day: '五', minutes: 14 },
    { day: '六', minutes: 22 },
    { day: '日', minutes: 18 },
  ],
}

export const BOOKSHELF_ITEMS = [
  { id: 'b1', icon: '🌙', title: '睡前星光集', count: 8, progress: 72 },
  { id: 'b2', icon: '🚀', title: '太空小队档案', count: 5, progress: 48 },
  { id: 'b3', icon: '🌲', title: '森林冒险笔记', count: 6, progress: 64 },
  { id: 'b4', icon: '📜', title: '成语故事卡', count: 12, progress: 90 },
]

export const THEME_PACKS = [
  { id: 'space', icon: '🚀', title: '星际探险主题包', desc: '火箭、星球、月亮基地和科学小知识', price: '120 故事星' },
  { id: 'animal', icon: '🐰', title: '动物朋友主题包', desc: '小兔、海龟、松鼠和友谊任务', price: '90 故事星' },
  { id: 'idiom', icon: '📜', title: '成语成长主题包', desc: '把成语讲成孩子听得懂的冒险', price: '80 故事星' },
]

export const VOICE_PRESETS = [
  { id: 'gentle', icon: '🌙', title: '温柔睡前', desc: '慢速、轻声、带停顿' },
  { id: 'adventure', icon: '🚀', title: '冒险讲述', desc: '明亮、有节奏、适合探险' },
  { id: 'curious', icon: '🔎', title: '科普伙伴', desc: '清晰、耐心、适合百科' },
]

export const PRIVACY_POINTS = [
  '不要求孩子输入真实姓名、地址、学校、电话或家庭隐私。',
  '家长可以清空故事记忆，管理年龄段和内容主题。',
  '不展示成人、暧昧、血腥、恐怖、赌博、毒品或自残内容。',
  '建议亲子共读场景下由家长陪同使用。',
]
