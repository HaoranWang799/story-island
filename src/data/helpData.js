import { BookOpen, Shield, Sparkles, Settings } from 'lucide-react'

export const HELP_CATEGORIES = [
  { icon: BookOpen, label: '开始讲故事', labelEn: 'Getting Started', count: '4 篇文章', countEn: '4 Articles', color: '#4DA3FF', bg: 'rgba(77,163,255,0.12)' },
  { icon: Shield, label: '儿童隐私与安全', labelEn: 'Child Safety', count: '4 篇文章', countEn: '4 Articles', color: '#5BBE7A', bg: 'rgba(91,190,122,0.12)' },
  { icon: Sparkles, label: '故事功能', labelEn: 'Story Features', count: '4 篇文章', countEn: '4 Articles', color: '#A98BFF', bg: 'rgba(169,139,255,0.12)' },
  { icon: Settings, label: '家长设置', labelEn: 'Parent Settings', count: '3 篇文章', countEn: '3 Articles', color: '#F5B84B', bg: 'rgba(245,184,75,0.12)' },
]

export const HELP_ARTICLES = {
  '开始讲故事': [
    { title: '如何开始第一个故事？', titleEn: 'How do I start the first story?', content: '在首页选择年龄段和故事分类，点击“开始讲故事”，StoryPal 会给出适龄、安全的故事开头。', contentEn: 'Choose an age range and category on Home, then tap Start Story.' },
    { title: '如何生成专属故事？', titleEn: 'How do I generate a custom story?', content: '进入“生成故事”，输入一个安全主题，例如太空、动物、森林、海底或友情冒险。', contentEn: 'Open Generate Story and enter a safe theme like space, animals, forest, ocean, or friendship.' },
    { title: '睡前故事怎么设置？', titleEn: 'How do bedtime stories work?', content: '在“故事朗读”选择“温柔睡前”，系统会使用更慢、更柔和的朗读节奏。', contentEn: 'Choose Gentle Bedtime in Story Reading for a slower, softer narration style.' },
    { title: '可以亲子共读吗？', titleEn: 'Can families read together?', content: '可以。建议家长和孩子一起选择主题、复述故事，并讨论故事里的积极价值。', contentEn: 'Yes. Parents can choose themes, retell stories, and discuss the lesson together.' },
  ],
  '儿童隐私与安全': [
    { title: 'StoryPal 会询问真实信息吗？', titleEn: 'Does StoryPal ask for real information?', content: '不会。系统不应要求儿童输入真实姓名、地址、学校、电话或家庭隐私。', contentEn: 'No. StoryPal should not ask children for real names, addresses, schools, phone numbers, or family privacy.' },
    { title: '不适合儿童的话题会怎样？', titleEn: 'What happens to unsafe topics?', content: '前端和后端都会进行基础拦截，并引导孩子换成太空、动物、魔法森林或友情冒险等安全主题。', contentEn: 'Frontend and backend checks redirect unsafe topics to safe themes.' },
    { title: '如何清空故事记忆？', titleEn: 'How do I clear story memory?', content: '在“家长设置”或“儿童隐私与安全”页面可以清空故事记忆。', contentEn: 'Use Parent Settings or Child Privacy and Safety to clear story memory.' },
    { title: '家长如何陪伴使用？', titleEn: 'How can parents guide usage?', content: '建议低龄儿童在家长陪同下使用，并把故事讨论延伸到现实生活中的友谊、诚实和责任。', contentEn: 'Younger children should use it with a parent and discuss friendship, honesty, and responsibility.' },
  ],
  '故事功能': [
    { title: '互动冒险是什么？', titleEn: 'What is interactive adventure?', content: '孩子可以选择角色下一步怎么做，StoryPal 会围绕安全、积极的方向续写。', contentEn: 'Children choose what a character does next, and StoryPal continues safely.' },
    { title: '科普百科怎么讲？', titleEn: 'How are science facts handled?', content: '科普故事会把知识放进情节里，例如海底发光生物、月亮变化或森林生态。', contentEn: 'Science facts are woven into stories, such as glowing sea life or moon phases.' },
    { title: '成语故事适合几岁？', titleEn: 'What ages fit idiom stories?', content: '7-12 岁适合基础成语，13-16 岁可以加入更复杂的选择和讨论。', contentEn: 'Ages 7-12 fit basic idioms; ages 13-16 can handle richer reflection.' },
    { title: '情绪管理故事有什么用？', titleEn: 'Why emotion stories?', content: '它帮助孩子通过角色经历学习表达生气、害怕、失落和勇敢。', contentEn: 'They help children learn to express anger, fear, disappointment, and courage.' },
  ],
  '家长设置': [
    { title: '如何限制年龄段？', titleEn: 'How do I limit age range?', content: '在设置中选择 3-6、7-12 或 13-16，故事会尽量匹配对应语言和复杂度。', contentEn: 'Choose ages 3-6, 7-12, or 13-16 in Settings.' },
    { title: '如何管理主题包？', titleEn: 'How do I manage theme packs?', content: '故事商店只提供安全主题包，例如动物朋友、太空冒险和成语成长。', contentEn: 'The shop only offers safe packs like animals, space, and idioms.' },
    { title: '可以关闭社区吗？', titleEn: 'Can I disable community?', content: '可以在家长设置中关闭故事广场入口，保留本地故事和书架功能。', contentEn: 'Parents can disable Story Square while keeping local stories and bookshelf.' },
  ],
}

export const HELP_FAQS = [
  { q: '孩子可以输入学校或电话吗？', qEn: 'Can children enter school or phone numbers?', a: '不建议，也不需要。StoryPal 会避免索取或保存这些隐私信息。', aEn: 'No. StoryPal does not need those private details.' },
  { q: '遇到不安全主题怎么办？', qEn: 'What if a topic is unsafe?', a: '系统会提示换成太空、动物、魔法森林或友情冒险等安全主题。', aEn: 'The app redirects to safe topics like space, animals, magic forest, or friendship.' },
  { q: '故事适合睡前听吗？', qEn: 'Are stories good for bedtime?', a: '可以选择温柔睡前朗读模式，并建议家长陪同共读。', aEn: 'Use Gentle Bedtime mode, ideally with parent-child reading.' },
]
