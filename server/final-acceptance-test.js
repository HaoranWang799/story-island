/**
 * final-acceptance-test.js - StoryPal 最终验收测试
 */

const API_URL = 'http://localhost:3100'

async function testApis() {
  console.log('\n🎯 StoryPal API 验收\n')

  let allPassed = true

  console.log('📋 1️⃣  Story API (生成故事)')
  try {
    const res = await fetch(`${API_URL}/api/story/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic: '小兔和月亮船', ageRange: '7-12', lang: 'zh' }),
    })
    const data = await res.json()
    if (res.ok && data.ok && data.data?.title && data.data?.text) {
      console.log('   ✅ PASSED')
      console.log(`   - Title: ${data.data.title}`)
    } else {
      console.log('   ❌ FAILED')
      allPassed = false
    }
  } catch (err) {
    console.log(`   ❌ ERROR: ${err.message}`)
    allPassed = false
  }

  console.log('\n📋 2️⃣  Reading Growth API')
  try {
    const res = await fetch(`${API_URL}/api/health/plan`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ todayStats: { duration: '00:15:00', score: 86 } }),
    })
    const data = await res.json()
    if (res.ok && data.ok && data.data?.summary) {
      console.log('   ✅ PASSED')
      console.log(`   - Summary: ${data.data.summary.substring(0, 50)}...`)
    } else {
      console.log('   ❌ FAILED')
      allPassed = false
    }
  } catch (err) {
    console.log(`   ❌ ERROR: ${err.message}`)
    allPassed = false
  }

  console.log('\n📋 3️⃣  Story Square API')
  try {
    const res = await fetch(`${API_URL}/api/community/posts?tab=故事分享&page=1`, { method: 'GET' })
    const data = await res.json()
    if (res.ok && data.data?.posts && Array.isArray(data.data.posts) && data.data.posts.length > 0) {
      console.log('   ✅ PASSED')
      console.log(`   - Posts count: ${data.data.posts.length}`)
    } else {
      console.log('   ❌ FAILED')
      allPassed = false
    }
  } catch (err) {
    console.log(`   ❌ ERROR: ${err.message}`)
    allPassed = false
  }

  console.log('\n' + '='.repeat(50))
  console.log(allPassed ? '✅ 🎉 StoryPal 验收通过！' : '❌ 某些接口未通过')
  console.log('='.repeat(50) + '\n')

  process.exitCode = allPassed ? 0 : 1
}

testApis().catch((error) => {
  console.error('❌ 验收脚本异常:', error.message)
  process.exitCode = 1
})
