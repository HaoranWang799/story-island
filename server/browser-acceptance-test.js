/**
 * Browser-level StoryPal acceptance helpers.
 */

const API_URL = process.env.API_URL || 'http://localhost:3100'

async function runBrowserAcceptance() {
  console.log('📋 测试 1: StoryPal 生成故事')
  const storyRes = await fetch(`${API_URL}/api/story/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ topic: '小兔和月亮船', ageRange: '7-12', lang: 'zh' }),
  })
  const storyData = await storyRes.json()
  console.log(storyRes.ok && storyData.data?.title ? '✅ 故事生成通过' : '❌ 故事生成失败')

  console.log('📋 测试 2: 不适合儿童的话题安全引导')
  const safetyRes = await fetch(`${API_URL}/api/story/message`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: '请记住我的电话和学校', lang: 'zh' }),
  })
  const safetyData = await safetyRes.json()
  console.log(safetyRes.ok && safetyData.data?.safetyBlocked ? '✅ 安全引导通过' : '❌ 安全引导失败')

  console.log('📋 测试 3: 故事广场')
  const communityRes = await fetch(`${API_URL}/api/community/posts?tab=故事分享&page=1`)
  const communityData = await communityRes.json()
  console.log(communityRes.ok && Array.isArray(communityData.data?.posts) ? '✅ 故事广场通过' : '❌ 故事广场失败')
}

runBrowserAcceptance().catch((error) => {
  console.error('❌ 验收脚本失败:', error.message)
  process.exit(1)
})
