export const seedPlans = [
  {
    source: 'fixed',
    summary: '本周阅读节奏稳定，建议继续保持睡前 15 分钟共读，并加入一次故事复述。',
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
    vibrationSuggestion: { mode: '温柔朗读', desc: '慢速、清晰、带停顿', reason: '适合睡前故事和亲子共读' },
    recoveryTips: [
      '让孩子选择一个角色复述故事',
      '睡前故事不宜太长，留一点想象空间',
      '共读结束后可以互道晚安，形成仪式感',
    ],
  },
]
