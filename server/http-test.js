/**
 * StoryPal HTTP smoke test.
 */

import http from 'http'

console.log('📋 模拟 HTTP POST /api/story/generate 请求...\n')

const payload = JSON.stringify({
  topic: '小兔和月亮船',
  ageRange: '7-12',
  lang: 'zh',
})

const options = {
  hostname: 'localhost',
  port: 3100,
  path: '/api/story/generate',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(payload),
  },
}

const req = http.request(options, (res) => {
  let data = ''
  res.on('data', (chunk) => { data += chunk })
  res.on('end', () => {
    console.log(`   状态: ${res.statusCode}`)
    console.log(`   响应: ${data.slice(0, 300)}`)
    process.exit(res.statusCode >= 200 && res.statusCode < 300 ? 0 : 1)
  })
})

req.on('error', (error) => {
  console.error('❌ 请求失败:', error.message)
  process.exit(1)
})

req.write(payload)
req.end()
