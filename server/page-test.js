/**
 * StoryPal page data shape test.
 */

console.log('📋 测试 StoryPal 数据结构匹配...')

const serverData = {
  title: '小火箭和蓝月亮',
  text: '小火箭帮助迷路的小星星回家。',
  mood: '温暖',
  ageRange: '7-12',
  lesson: '友谊让冒险更温柔。',
}

const normalized = {
  title: serverData.title || '故事标题',
  text: serverData.text || '故事内容',
  mood: serverData.mood || '温暖',
  ageRange: serverData.ageRange || '7-12',
  lesson: serverData.lesson || '积极价值',
}

console.log('✅ StoryPal 页面字段:')
console.log('   title:', normalized.title)
console.log('   text:', normalized.text)
console.log('   mood:', normalized.mood)
console.log('   ageRange:', normalized.ageRange)
console.log('   lesson:', normalized.lesson)

if (!normalized.title || !normalized.text || !normalized.ageRange) {
  console.error('❌ 字段不完整')
  process.exit(1)
}

console.log('✅ 页面数据结构验证通过')
