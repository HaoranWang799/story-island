/**
 * 故事广场 Mock 数据
 */

const COMMUNITY_POSTS = {
  '故事分享': [
    {
      id: 1,
      templateId: 'moon-bunny',
      templateName: '月亮船和小兔邮差',
      avatar: '🌙',
      name: '星星妈妈',
      time: '1小时前',
      content: '今晚和孩子一起读了月亮船故事，读到萤火虫帮忙找愿望时，他主动说“朋友要一起想办法”。很适合睡前共读。',
      imgColor: 'from-[#BDEBFF] to-[#FFF2B8]',
      imgEmoji: '🐰',
      likes: 892,
      comments: 64,
      bookmarks: 178,
      tags: ['#睡前故事', '#亲子共读', '#友谊'],
      topComments: [
        { avatar: '📚', name: '书架小管家', text: '这个主题很适合做复述练习。', likes: 34 },
      ],
    },
    {
      id: 2,
      templateId: 'rocket-pack',
      templateName: '会唱歌的火箭背包',
      avatar: '🚀',
      name: '小航天员',
      time: '3小时前',
      content: '太空冒险主题太受欢迎了！孩子自己给火箭背包加了一句口号：带着善意出发。',
      imgColor: 'from-[#C8D9FF] to-[#DFF7C4]',
      imgEmoji: '🚀',
      likes: 1247,
      comments: 89,
      bookmarks: 312,
      tags: ['#太空冒险', '#勇气', '#想象力'],
      topComments: [
        { avatar: '⭐', name: '晚安星球', text: '这句口号真棒。', likes: 67 },
      ],
    },
  ],
  '共读技巧': [
    {
      id: 3,
      templateId: 'retell-map',
      templateName: '森林地图日',
      avatar: '🧭',
      name: '共读老师',
      time: '昨天',
      content: '读完冒险故事后，可以让孩子用“开头、遇到问题、怎么解决、学到了什么”四步复述，表达会更清楚。',
      imgColor: 'from-[#DFF7C4] to-[#BDEBFF]',
      imgEmoji: '🌲',
      likes: 678,
      comments: 45,
      bookmarks: 267,
      tags: ['#复述练习', '#表达力'],
      topComments: [
        { avatar: '📝', name: '小小记录员', text: '四步法很容易坚持。', likes: 38 },
      ],
    },
  ],
  '创作展示': [
    {
      id: 4,
      templateId: 'sea-science',
      templateName: '会发光的海底朋友',
      avatar: '🐠',
      name: '蓝鲸画室',
      time: '2天前',
      content: '画了一个海底科普故事封面：小丑鱼、海龟和会发光的浮游生物一起探索珊瑚礁。',
      imgColor: 'from-[#BDEBFF] to-[#C8D9FF]',
      imgEmoji: '🐠',
      likes: 1567,
      comments: 112,
      bookmarks: 445,
      tags: ['#海底世界', '#科普百科', '#插画'],
      topComments: [
        { avatar: '🌈', name: '彩虹故事机', text: '很适合做主题包封面。', likes: 89 },
      ],
    },
  ],
}

function getPostsByTab(tab = '故事分享', page = 1, limit = 5) {
  const allPosts = COMMUNITY_POSTS[tab] || COMMUNITY_POSTS['故事分享']
  const total = allPosts.length
  const startIndex = (page - 1) * limit
  const posts = allPosts.slice(startIndex, startIndex + limit)

  return {
    posts,
    tab,
    page,
    limit,
    total,
    hasMore: startIndex + limit < total,
    _source: 'mock',
  }
}

export {
  COMMUNITY_POSTS,
  getPostsByTab,
}
