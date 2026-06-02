import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Pause, Play, RotateCcw } from 'lucide-react'
import HeaderBar from '../components/ui/HeaderBar'
import { TODAY_STORY } from '../data/storyContent'

export default function PlayerPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const story = location.state?.story || TODAY_STORY
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(18)

  useEffect(() => {
    if (!playing) return undefined
    const timer = window.setInterval(() => {
      setProgress((value) => (value >= 100 ? 100 : value + 1))
    }, 180)
    return () => window.clearInterval(timer)
  }, [playing])

  useEffect(() => {
    if (progress >= 100) setPlaying(false)
  }, [progress])

  return (
    <div className="min-h-screen bg-app-bg text-[#243245]">
      <HeaderBar title="故事播放器" subtitle="Story Player" onBack={() => navigate(-1)} />
      <main className="px-4 py-5">
        <section className="rounded-[32px] border border-white bg-white/85 p-5 text-center shadow-[0_16px_34px_rgba(77,163,255,0.14)]">
          <div className="mx-auto grid h-32 w-32 place-items-center rounded-[40px] bg-[#FFF2B8] text-6xl">
            {story.icon || story.emoji || '📚'}
          </div>
          <h1 className="mt-5 text-2xl font-extrabold">{story.title}</h1>
          <p className="mt-2 text-sm font-semibold text-[#5F7694]">{story.ageRange || '7-12'} · {story.mood || story.tag || '温暖'}</p>
          <p className="mt-5 text-left text-sm leading-7 text-[#425772]">{story.text || story.lesson || '故事准备好了。'}</p>

          <div className="mt-6 h-3 overflow-hidden rounded-full bg-[#EAF8FF]">
            <div className="h-full rounded-full bg-[#4DA3FF]" style={{ width: `${progress}%` }} />
          </div>
          <div className="mt-2 flex justify-between text-xs font-bold text-[#7A8EA8]">
            <span>{Math.round(progress)}%</span>
            <span>{story.lesson || '积极成长'}</span>
          </div>

          <div className="mt-6 flex justify-center gap-3">
            <button
              onClick={() => setProgress(0)}
              className="grid h-12 w-12 place-items-center rounded-full bg-[#F5F0FF] text-[#7C62D9]"
            >
              <RotateCcw size={20} />
            </button>
            <button
              onClick={() => setPlaying((value) => !value)}
              className="btn-main grid h-14 w-14 place-items-center rounded-full text-white"
            >
              {playing ? <Pause size={24} /> : <Play size={24} />}
            </button>
          </div>
        </section>
      </main>
    </div>
  )
}
