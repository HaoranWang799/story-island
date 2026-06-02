import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { BookOpen, Sparkles } from 'lucide-react'
import { generateStory } from '../api/story'
import HeaderBar from '../components/ui/HeaderBar'
import { AGE_RANGES, STORY_PROMPTS } from '../data/storyContent'
import { checkStoryInputSafety, getSafeStoryGuidance } from '../utils/storySafety'

export default function ScriptsPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const [topic, setTopic] = useState(location.state?.category || '')
  const [ageRange, setAgeRange] = useState(location.state?.ageRange || '7-12')
  const [story, setStory] = useState(null)
  const [loading, setLoading] = useState(false)
  const [notice, setNotice] = useState('')

  const submit = async (value = topic) => {
    const safeTopic = String(value || '').trim()
    if (!safeTopic || loading) return

    const safety = checkStoryInputSafety(safeTopic)
    if (!safety.safe) {
      setNotice(getSafeStoryGuidance('zh'))
      setStory(null)
      return
    }

    setNotice('')
    setLoading(true)
    const result = await generateStory({
      topic: safeTopic,
      ageRange,
      mood: '温暖',
      lang: 'zh',
    })
    setStory(result)
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-app-bg text-[#243245]">
      <HeaderBar title="生成故事" subtitle="Create Story" onBack={() => navigate(-1)} />

      <main className="space-y-5 px-4 py-5">
        <section className="rounded-[28px] border border-white bg-white/82 p-4 shadow-[0_12px_28px_rgba(77,163,255,0.12)]">
          <label className="text-sm font-extrabold">故事主题</label>
          <textarea
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
            maxLength={300}
            rows={4}
            placeholder="例如：小兔和月亮船、太空友情冒险、海底科普故事"
            className="mt-3 w-full resize-none rounded-3xl border border-[#BDEBFF] bg-[#F8FCFF] px-4 py-3 text-sm leading-6 outline-none"
          />

          <div className="mt-4 grid grid-cols-3 gap-2">
            {AGE_RANGES.map((item) => (
              <button
                key={item.id}
                onClick={() => setAgeRange(item.id)}
                className={`rounded-2xl px-3 py-2 text-xs font-bold ${
                  ageRange === item.id
                    ? 'bg-[#4DA3FF] text-white'
                    : 'bg-[#EAF8FF] text-[#3A8DFF]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {notice && (
            <div className="mt-4 rounded-3xl bg-[#FFF2B8] px-4 py-3 text-sm font-semibold leading-6 text-[#7A5C12]">
              {notice}
            </div>
          )}

          <button
            onClick={() => submit()}
            disabled={loading || !topic.trim()}
            className="btn-main mt-4 flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-bold text-white disabled:opacity-60"
          >
            <Sparkles size={18} />
            {loading ? '正在生成...' : '生成适龄故事'}
          </button>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold">灵感主题</h2>
          <div className="flex flex-wrap gap-2">
            {STORY_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                onClick={() => {
                  setTopic(prompt)
                  submit(prompt)
                }}
                className="rounded-full bg-white/80 px-3 py-2 text-xs font-semibold text-[#5F7694] shadow-sm"
              >
                {prompt}
              </button>
            ))}
          </div>
        </section>

        {story && (
          <section className="rounded-[28px] border border-white bg-white/85 p-5 shadow-[0_12px_28px_rgba(77,163,255,0.12)]">
            <div className="flex items-center gap-2 text-xs font-bold text-[#3A8DFF]">
              <BookOpen size={16} />
              {story.ageRange} · {story.mood}
            </div>
            <h2 className="mt-3 text-xl font-extrabold">{story.title}</h2>
            <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-[#425772]">{story.text}</p>
            <div className="mt-4 rounded-3xl bg-[#EDFAE9] px-4 py-3 text-sm font-bold text-[#3A8B55]">
              {story.lesson}
            </div>
            <button
              onClick={() => navigate('/player', { state: { story } })}
              className="mt-4 w-full rounded-full border border-[#BDEBFF] bg-[#EAF8FF] px-4 py-3 text-sm font-bold text-[#3A8DFF]"
            >
              放入故事播放器
            </button>
          </section>
        )}
      </main>
    </div>
  )
}
