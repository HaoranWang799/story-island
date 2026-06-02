import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Send, ShieldCheck, Sparkles, Trash2 } from 'lucide-react'
import { sendStoryMessage } from '../api/story'
import HeaderBar from '../components/ui/HeaderBar'
import { CHAT_STARTERS } from '../data/storyContent'
import { checkStoryInputSafety, getSafeStoryGuidance } from '../utils/storySafety'

const OPENING_MESSAGE = {
  role: 'assistant',
  text: '你好，我是 StoryPal。我们可以一起创作故事、扮演安全的故事角色，或者讨论主角下一步怎么做。',
  mood: '温暖',
}

export default function ChatPage() {
  const navigate = useNavigate()
  const [messages, setMessages] = useState([OPENING_MESSAGE])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (value = input) => {
    const text = String(value || '').trim()
    if (!text || loading) return

    const safety = checkStoryInputSafety(text)
    if (!safety.safe) {
      setMessages((items) => [
        ...items,
        { role: 'user', text },
        { role: 'assistant', text: getSafeStoryGuidance('zh'), mood: '温暖', safetyBlocked: true },
      ])
      setInput('')
      return
    }

    setInput('')
    setLoading(true)
    setMessages((items) => [...items, { role: 'user', text }])

    const result = await sendStoryMessage({
      text,
      context: { ageRange: '7-12', mood: '温暖' },
      lang: 'zh',
    })

    setMessages((items) => [
      ...items,
      {
        role: 'assistant',
        title: result.title,
        text: result.text,
        mood: result.mood,
        lesson: result.lesson,
        safetyBlocked: result.safetyBlocked,
      },
    ])
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-app-bg text-[#243245]">
      <HeaderBar title="和故事伙伴聊天" subtitle="StoryPal Chat" onBack={() => navigate(-1)} />

      <main className="space-y-4 px-4 pb-28 pt-4">
        <div className="rounded-3xl border border-[#BDEBFF] bg-white/80 p-3">
          <div className="flex items-center gap-2 text-xs font-bold text-[#3A8DFF]">
            <ShieldCheck size={16} />
            故事创作 · 角色扮演 · 问题引导
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {CHAT_STARTERS.map((starter) => (
            <button
              key={starter}
              onClick={() => submit(starter)}
              className="rounded-full bg-white/80 px-3 py-2 text-xs font-semibold text-[#5F7694] shadow-sm"
            >
              {starter}
            </button>
          ))}
        </div>

        <section className="space-y-3">
          {messages.map((message, index) => {
            const isUser = message.role === 'user'
            return (
              <div key={`${message.role}-${index}`} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[82%] rounded-[24px] px-4 py-3 text-sm leading-6 shadow-sm ${
                    isUser
                      ? 'bg-[#4DA3FF] text-white'
                      : 'border border-white bg-white/85 text-[#243245]'
                  }`}
                >
                  {message.title && <div className="mb-1 font-extrabold">{message.title}</div>}
                  <div>{message.text}</div>
                  {message.lesson && (
                    <div className="mt-2 rounded-full bg-[#EDFAE9] px-3 py-1 text-[11px] font-bold text-[#3A8B55]">
                      {message.lesson}
                    </div>
                  )}
                </div>
              </div>
            )
          })}
          {loading && (
            <div className="flex justify-start">
              <div className="rounded-[24px] border border-white bg-white/85 px-4 py-3 text-sm font-semibold text-[#7A8EA8]">
                StoryPal 正在想一个安全的故事...
              </div>
            </div>
          )}
        </section>
      </main>

      <footer className="fixed bottom-0 left-1/2 z-40 w-full max-w-[430px] -translate-x-1/2 border-t border-[#BDEBFF] bg-white/90 p-3 backdrop-blur">
        <div className="flex items-end gap-2">
          <button
            onClick={() => setMessages([OPENING_MESSAGE])}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#F5F0FF] text-[#7C62D9]"
          >
            <Trash2 size={18} />
          </button>
          <textarea
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !event.shiftKey) {
                event.preventDefault()
                submit()
              }
            }}
            rows={1}
            maxLength={300}
            placeholder="输入故事主题或角色问题"
            className="max-h-28 min-h-11 flex-1 resize-none rounded-3xl border border-[#BDEBFF] bg-white px-4 py-3 text-sm text-[#243245] outline-none"
          />
          <button
            onClick={() => submit()}
            disabled={loading}
            className="btn-main grid h-11 w-11 shrink-0 place-items-center rounded-full text-white disabled:opacity-60"
          >
            {loading ? <Sparkles size={18} /> : <Send size={18} />}
          </button>
        </div>
      </footer>
    </div>
  )
}
