/**
 * server/providers/mockProvider.js — StoryPal fallback provider
 */

const STORY_POOL = {
  zh: [
    {
      title: '月亮船和小兔邮差',
      text: '小兔邮差每天把森林朋友的愿望送到月亮船上。一天，它发现小刺猬的愿望掉进草丛，于是请萤火虫一起照亮小路。大家找到愿望后，月亮船洒下一片柔和的光。小兔明白了，细心和合作能把小小的遗憾变成温暖的惊喜。',
      mood: '温暖',
      ageRange: '3-6',
      lesson: '细心和合作能帮助朋友。',
    },
    {
      title: '会唱歌的火箭背包',
      text: '小米得到一个会唱歌的火箭背包，却发现它只在别人需要帮助时才会起飞。她和背包一起把迷路的小云朵送回天空，又帮海边的灯塔重新亮起来。最后，背包唱出最响亮的一句：真正的勇敢，是带着善意出发。',
      mood: '冒险',
      ageRange: '7-12',
      lesson: '勇敢要和善意在一起。',
    },
    {
      title: '成语森林里的守株待兔',
      text: '成语森林里有一棵会讲故事的树。它告诉孩子们，等兔子自己撞上树桩并不是好办法。小狐狸听完后决定每天练习种胡萝卜，还邀请朋友一起记录天气。秋天到来时，它收获的不只是胡萝卜，还有踏实努力带来的快乐。',
      mood: '好奇',
      ageRange: '7-12',
      lesson: '不能只等好运，要靠努力创造机会。',
    },
  ],
  en: [
    {
      title: 'The Moon Boat and the Bunny Mailer',
      text: 'Every evening, a bunny mailer carried forest wishes to the moon boat. When one wish slipped into the grass, fireflies helped light the path. Together they found it, and the moon boat sprinkled gentle silver light over the trees. The bunny learned that careful teamwork can turn a small mistake into a warm surprise.',
      mood: 'warm',
      ageRange: '3-6',
      lesson: 'Care and teamwork help friends.',
    },
    {
      title: 'The Singing Rocket Backpack',
      text: 'Mia found a rocket backpack that only flew when someone needed help. Together they guided a lost cloud home and helped a lighthouse shine again. At sunset the backpack sang its brightest line: real courage starts with kindness.',
      mood: 'adventurous',
      ageRange: '7-12',
      lesson: 'Courage is best when it is kind.',
    },
  ],
}

const READING_PLAN_POOL = {
  zh: [
    {
      summary: '本周阅读节奏稳定，适合继续保持睡前共读，并加入一次互动复述。',
      dietFocus: '阅读节奏',
      dietSuggestions: [
        { name: '睡前 15 分钟', benefit: '固定共读时间，帮助孩子形成稳定习惯' },
        { name: '问题卡片', benefit: '读后问一个“如果是你会怎么做”，训练表达' },
        { name: '角色声音', benefit: '用不同声音朗读角色，提升参与感' },
        { name: '安静角落', benefit: '减少干扰，让故事更容易被听见' },
      ],
      exerciseSuggestions: [
        { name: '故事复述', plan: '每周 3 次，每次说出开头、经过、结尾', reason: '训练叙事结构和记忆' },
        { name: '词语收藏', plan: '每天挑 2 个喜欢的词写进故事本', reason: '积累表达素材' },
        { name: '亲子续编', plan: '周末一起续写 5 句话', reason: '激发想象力和协作' },
      ],
      nextVibrationMode: {
        mode: '温柔朗读',
        desc: '慢速、清晰、带停顿的讲述节奏',
        reason: '适合睡前故事和亲子共读',
      },
    },
  ],
  en: [
    {
      summary: 'The reading rhythm looks steady. Keep bedtime reading and add one retelling activity this week.',
      dietFocus: 'Reading Rhythm',
      dietSuggestions: [
        { name: '15-minute bedtime read', benefit: 'Builds a calm, repeatable habit.' },
        { name: 'Question card', benefit: 'Encourages children to explain choices.' },
        { name: 'Character voices', benefit: 'Makes reading more playful and memorable.' },
        { name: 'Quiet corner', benefit: 'Reduces distractions and improves focus.' },
      ],
      exerciseSuggestions: [
        { name: 'Story retelling', plan: '3 times weekly: beginning, middle, ending', reason: 'Builds narrative memory.' },
        { name: 'Word collection', plan: 'Pick 2 favorite words each day', reason: 'Grows expressive vocabulary.' },
        { name: 'Family continuation', plan: 'Write 5 new lines on weekends', reason: 'Builds imagination and cooperation.' },
      ],
      nextVibrationMode: {
        mode: 'Gentle Read-Aloud',
        desc: 'Slow, clear narration with soft pauses.',
        reason: 'Best for bedtime and parent-child reading.',
      },
    },
  ],
}

function resolveLang(lang) {
  return lang === 'en' ? 'en' : 'zh'
}

function pick(pool) {
  return pool[Math.floor(Math.random() * pool.length)]
}

export async function generateStory(promptPayload = {}) {
  console.log('📦 [MockProvider] 返回儿童安全故事')
  const activeLang = resolveLang(promptPayload?.lang)
  await new Promise((resolve) => setTimeout(resolve, Math.random() * 300 + 120))
  return {
    ...pick(STORY_POOL[activeLang]),
    lang: activeLang,
  }
}

export async function generateLoverMessage(promptPayload = {}) {
  return generateStory(promptPayload)
}

export async function generateHealthPlan(promptPayload = {}) {
  console.log('📦 [MockProvider] 返回阅读成长计划')
  const activeLang = resolveLang(promptPayload?.lang)
  await new Promise((resolve) => setTimeout(resolve, Math.random() * 500 + 200))
  return {
    ...pick(READING_PLAN_POOL[activeLang]),
    lang: activeLang,
  }
}

export async function getCommunityPosts(tab, page, limit) {
  console.log('📦 [MockProvider] 返回故事广场帖子')
  await new Promise((resolve) => setTimeout(resolve, Math.random() * 300 + 120))
  const { getPostsByTab } = await import('../data/communityData.js')
  return {
    ...getPostsByTab(tab, page, limit),
    _provider: 'mock',
  }
}

export const mockProvider = {
  generateStory,
  generateLoverMessage,
  generateHealthPlan,
  getCommunityPosts,
}

export default mockProvider
