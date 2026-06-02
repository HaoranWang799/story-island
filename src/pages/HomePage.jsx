import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BookOpen, ChevronRight, MessageCircle, Moon, Sparkles } from 'lucide-react'
import { AGE_RANGES, FEATURED_STORIES, STORY_CATEGORIES, TODAY_STORY } from '../data/storyContent'

export default function HomePage() {
  const navigate = useNavigate()
  const [ageRange, setAgeRange] = useState('7-12')

  return (
    <div className="page-enter px-4 py-5 space-y-5 text-[#243245]">
      <section className="page-section rounded-[28px] bg-white/82 border border-white shadow-[0_12px_30px_rgba(77,163,255,0.14)] p-5 overflow-hidden">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#3A8DFF]">今日故事</p>
            <h1 className="mt-2 text-2xl font-extrabold leading-tight">{TODAY_STORY.title}</h1>
            <p className="mt-2 text-sm leading-6 text-[#5F7694]">{TODAY_STORY.text}</p>
          </div>
          <div className="grid h-20 w-20 shrink-0 place-items-center rounded-[24px] bg-[#FFF2B8] text-4xl shadow-inner">
            {TODAY_STORY.emoji}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
          <span className="rounded-full bg-[#EAF8FF] px-3 py-1 text-[#3A8DFF]">{TODAY_STORY.ageRange}</span>
          <span className="rounded-full bg-[#F5F0FF] px-3 py-1 text-[#7C62D9]">{TODAY_STORY.mood}</span>
          <span className="rounded-full bg-[#EDFAE9] px-3 py-1 text-[#3A8B55]">{TODAY_STORY.lesson}</span>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            onClick={() => navigate('/chat')}
            className="btn-main flex items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-bold text-white"
          >
            <MessageCircle size={18} />
            开始讲故事
          </button>
          <button
            onClick={() => navigate('/scripts')}
            className="flex items-center justify-center gap-2 rounded-full border border-[#BDEBFF] bg-white px-4 py-3 text-sm font-bold text-[#3A8DFF]"
          >
            <Sparkles size={18} />
            生成故事
          </button>
        </div>
      </section>

      <section className="page-section page-delay-1 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold">年龄段</h2>
          <Moon size={18} className="text-[#A98BFF]" />
        </div>
        <div className="grid grid-cols-3 gap-2">
          {AGE_RANGES.map((item) => {
            const active = item.id === ageRange
            return (
              <button
                key={item.id}
                onClick={() => setAgeRange(item.id)}
                className={`rounded-2xl border px-3 py-3 text-left transition ${
                  active
                    ? 'border-[#4DA3FF] bg-[#EAF8FF] text-[#1F6ED4]'
                    : 'border-white bg-white/70 text-[#5F7694]'
                }`}
              >
                <div className="text-sm font-extrabold">{item.label}</div>
                <div className="mt-1 text-[11px] leading-4">{item.desc}</div>
              </button>
            )
          })}
        </div>
      </section>

      <section className="page-section page-delay-2 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold">故事分类</h2>
          <BookOpen size={18} className="text-[#5BBE7A]" />
        </div>
        <div className="grid grid-cols-4 gap-2">
          {STORY_CATEGORIES.map((category) => (
            <button
              key={category.id}
              onClick={() => navigate('/scripts', { state: { category: category.title, ageRange } })}
              className="min-h-[82px] rounded-3xl border border-white bg-white/78 p-2 text-center shadow-[0_8px_20px_rgba(95,118,148,0.08)]"
            >
              <div className="mx-auto grid h-9 w-9 place-items-center rounded-2xl text-xl" style={{ backgroundColor: category.color }}>
                {category.icon}
              </div>
              <div className="mt-2 text-[11px] font-bold leading-4 text-[#243245]">{category.title}</div>
            </button>
          ))}
        </div>
      </section>

      <section className="page-section page-delay-3 space-y-3 pb-4">
        <h2 className="text-base font-bold">精选故事</h2>
        <div className="space-y-3">
          {FEATURED_STORIES.map((story) => (
            <button
              key={story.id}
              onClick={() => navigate('/player', { state: { story } })}
              className="flex w-full items-center gap-3 rounded-3xl border border-white bg-white/80 p-3 text-left shadow-[0_8px_22px_rgba(95,118,148,0.08)]"
            >
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#FFF2B8] text-2xl">
                {story.icon}
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-extrabold">{story.title}</div>
                <div className="mt-1 flex gap-2 text-[11px] font-semibold text-[#5F7694]">
                  <span>{story.ageRange}</span>
                  <span>{story.tag}</span>
                  <span>{story.lesson}</span>
                </div>
              </div>
              <ChevronRight size={18} className="text-[#9BAFC6]" />
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}
