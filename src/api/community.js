/**
 * src/api/community.js — 故事广场 API
 */

import { COMMUNITY_POSTS } from '../data/storyContent'
import { get, withRetry } from './client'

function normalizeCommunityPost(post = {}, index = 0, tab = '故事分享') {
  return {
    id: post.id ?? `${tab}-${index + 1}`,
    templateId: post.templateId || `story-${tab}-${index + 1}`,
    templateName: post.templateName || post.title || '',
    avatar: post.avatar || '📚',
    name: post.name || '故事岛用户',
    time: post.time || '刚刚',
    gender: '',
    content: post.content || '分享了一个安全有趣的故事灵感。',
    imgColor: post.imgColor || 'from-[#BDEBFF] to-[#FFF2B8]',
    imgEmoji: post.imgEmoji || post.avatar || '📚',
    likes: Number(post.likes || 0),
    comments: Number(post.comments || 0),
    bookmarks: Number(post.bookmarks || 0),
    tags: Array.isArray(post.tags) ? post.tags : [],
    topComments: Array.isArray(post.topComments) ? post.topComments : [],
  }
}

function normalizeCommunityResponse(serverData = {}, tab = '故事分享', page = 1) {
  const posts = Array.isArray(serverData.posts)
    ? serverData.posts.map((post, index) => normalizeCommunityPost(post, index, tab))
    : []

  return {
    posts,
    tab: serverData.tab || tab,
    page: Number(serverData.page || page),
    hasMore: Boolean(serverData.hasMore),
    total: Number(serverData.total || posts.length),
    source: serverData._provider === 'mock' ? 'mock' : 'live',
    provider: serverData._provider,
  }
}

export async function fetchCommunityPosts(options = {}) {
  const { tab = '故事分享', page = 1, limit = 5 } = options

  try {
    const response = await get('/api/community/posts', {
      query: { tab, page, limit },
      ...withRetry(2),
      timeout: 10000,
    })

    if (response.ok && response.data) {
      return normalizeCommunityResponse(response.data, tab, page)
    }
    throw new Error(response?.error?.message || '故事广场接口返回无效')
  } catch (error) {
    return getMockPosts(tab, page, limit)
  }
}

function getMockPosts(tab = '故事分享', page = 1, limit = 5) {
  const startIndex = (page - 1) * limit
  const posts = COMMUNITY_POSTS
    .slice(startIndex, startIndex + limit)
    .map((post, index) => normalizeCommunityPost(post, startIndex + index, tab))

  return {
    posts,
    tab,
    page,
    hasMore: startIndex + limit < COMMUNITY_POSTS.length,
    total: COMMUNITY_POSTS.length,
    source: 'mock',
  }
}
