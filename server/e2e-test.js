/**
 * 端到端验证脚本 — StoryPal 后端链路
 */

import { config } from 'dotenv'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
config({ path: join(__dirname, '.env') })

console.log('\n🔍 StoryPal 端到端验证链路测试\n')

console.log('📋 测试 1: Provider 工厂是否能正确调用...')
try {
  await import('./providers/providerFactory.js')
  console.log('✅ ProviderFactory 导入成功')
} catch (e) {
  console.error('❌ ProviderFactory 导入失败:', e.message)
  process.exit(1)
}

console.log('\n📋 测试 2: Story Service 是否能初始化...')
try {
  const { generateStory, generateMessage } = await import('./services/storyService.js')
  if (!generateStory || !generateMessage) throw new Error('缺少故事生成函数')
  console.log('✅ StoryService 导入成功')
} catch (e) {
  console.error('❌ StoryService 导入失败:', e.message)
  process.exit(1)
}

console.log('\n📋 测试 3: Story Controller 是否能初始化...')
try {
  const { handleGenerateStory, handlePostMessage } = await import('./controllers/storyController.js')
  if (!handleGenerateStory || !handlePostMessage) throw new Error('缺少控制器函数')
  console.log('✅ StoryController 导入成功')
} catch (e) {
  console.error('❌ StoryController 导入失败:', e.message)
  process.exit(1)
}

console.log('\n📋 测试 4: Story Routes 是否能初始化...')
try {
  await import('./routes/story.js')
  console.log('✅ Story Routes 导入成功')
} catch (e) {
  console.error('❌ Story Routes 导入失败:', e.message)
  process.exit(1)
}

console.log('\n📋 测试 5: Mock Provider 是否能返回故事...')
try {
  const { mockProvider } = await import('./providers/mockProvider.js')
  const mockData = await mockProvider.generateStory({ lang: 'zh' })
  console.log('✅ Mock Provider 返回数据:', JSON.stringify(mockData, null, 2))

  if (!mockData.title || !mockData.text || !mockData.ageRange) {
    console.error('❌ Mock 返回的数据结构不完整')
    process.exit(1)
  }
} catch (e) {
  console.error('❌ Mock Provider 测试失败:', e.message)
  process.exit(1)
}

console.log('\n📋 测试 6: Grok Provider 是否能初始化...')
try {
  await import('./providers/grokProvider.js')
  console.log('✅ Grok Provider 导入成功')
} catch (e) {
  console.error('❌ Grok Provider 导入失败:', e.message)
  process.exit(1)
}

console.log('\n📋 测试 7: Service 层是否能通过 Provider 工厂正确路由调用...')
try {
  const { generateStory } = await import('./services/storyService.js')
  const result = await generateStory({ topic: '小兔和月亮船', ageRange: '7-12', lang: 'zh' })

  console.log('✅ Service 调用成功!')
  console.log('   返回数据结构:', {
    title: result.title ? '✓ 有标题' : '✗ 无标题',
    text: result.text ? '✓ 有正文' : '✗ 无正文',
    mood: result.mood ? '✓ 有氛围' : '✗ 无氛围',
    ageRange: result.ageRange ? '✓ 有年龄段' : '✗ 无年龄段',
  })

  if (!result.title || !result.text || !result.ageRange) {
    console.error('❌ 返回数据结构不完整!')
    process.exit(1)
  }
} catch (e) {
  console.error('❌ Service 调用失败:', e.message)
  process.exit(1)
}

console.log('\n✅ 所有验证通过！StoryPal 后端链路完整可用。\n')
process.exit(0)
