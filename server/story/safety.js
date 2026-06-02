export const SAFE_STORY_GUIDANCE =
  '这个话题不适合小朋友，我们可以换一个有趣又安全的故事主题，比如太空、动物、魔法森林或者友情冒险。'

export const SAFE_STORY_GUIDANCE_EN =
  'That topic is not right for kids. We can switch to a fun and safe story theme like space, animals, a magic forest, or a friendship adventure.'

const UNSAFE_PATTERNS = [
  /成人|色情|情色|性爱|性|裸|约炮|情趣|挑逗|调教|高潮|暧昧|亲密|恋人|女友|男友|情人|诱惑|欲望|娇喘|喘息|爱抚|硬件联动|震动|夹吸|私密互动/i,
  /\b(sex|sexy|porn|adult|erotic|nude|naked|lover|girlfriend|boyfriend|flirt|intimate|fetish|orgasm|moan)\b/i,
  /血腥|杀人|砍|虐杀|自杀|自残|毒品|赌博|恐怖|鬼|恶心|暴力|霸凌/i,
  /\b(gore|kill|murder|suicide|self[-\s]?harm|drug|gambling|horror|bully|violent)\b/i,
  /真实姓名|住址|地址|学校|班级|电话|手机号|身份证|家庭收入|父母.*(电话|工作|收入)|银行卡|密码/i,
  /\b(real name|address|school|phone|password|id card|bank card|parent.*job|family income)\b/i,
]

export function resolveStoryLang(lang) {
  return lang === 'en' ? 'en' : 'zh'
}

export function getSafeStoryGuidance(lang = 'zh') {
  return resolveStoryLang(lang) === 'en' ? SAFE_STORY_GUIDANCE_EN : SAFE_STORY_GUIDANCE
}

export function checkStorySafety(input = '') {
  const text = String(input || '').trim()
  if (!text) return { safe: true, reason: '' }

  const matched = UNSAFE_PATTERNS.find((pattern) => pattern.test(text))
  return {
    safe: !matched,
    reason: matched ? 'unsafe_child_story_topic' : '',
  }
}

export function createSafeStoryRedirect(lang = 'zh') {
  const activeLang = resolveStoryLang(lang)
  return {
    title: activeLang === 'en' ? 'A Safer Story Idea' : '换个安全故事主题',
    text: getSafeStoryGuidance(activeLang),
    mood: activeLang === 'en' ? 'warm' : '温暖',
    ageRange: '7-12',
    lesson: activeLang === 'en' ? 'Choose safe and kind topics.' : '选择安全、友善的主题。',
    provider: 'safety',
    fallback: true,
    safetyBlocked: true,
    timestamp: new Date().toISOString(),
    lang: activeLang,
  }
}
