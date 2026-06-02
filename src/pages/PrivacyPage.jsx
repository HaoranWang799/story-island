import { useNavigate } from 'react-router-dom'
import { Lock, ShieldCheck, Trash2 } from 'lucide-react'
import { clearStoryMemory } from '../api/story'
import HeaderBar from '../components/ui/HeaderBar'
import { PRIVACY_POINTS } from '../data/storyContent'

export default function PrivacyPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-app-bg text-[#243245]">
      <HeaderBar title="儿童隐私与安全" subtitle="Child Safety" onBack={() => navigate(-1)} />
      <main className="space-y-5 px-4 py-5">
        <section className="rounded-[30px] border border-white bg-white/85 p-5 shadow-[0_12px_28px_rgba(77,163,255,0.12)]">
          <div className="grid h-16 w-16 place-items-center rounded-[24px] bg-[#EDFAE9] text-[#3A8B55]">
            <ShieldCheck size={32} />
          </div>
          <h1 className="mt-4 text-2xl font-extrabold">安全故事边界</h1>
          <p className="mt-2 text-sm leading-6 text-[#5F7694]">StoryPal 面向儿童和青少年，默认围绕适龄故事、成长陪伴和亲子共读。</p>
        </section>

        <section className="space-y-3">
          {PRIVACY_POINTS.map((point) => (
            <div key={point} className="flex gap-3 rounded-3xl border border-white bg-white/80 p-4">
              <Lock size={18} className="mt-0.5 shrink-0 text-[#3A8DFF]" />
              <p className="text-sm leading-6 text-[#425772]">{point}</p>
            </div>
          ))}
        </section>

        <button
          onClick={() => clearStoryMemory()}
          className="flex w-full items-center justify-center gap-2 rounded-full border border-[#BDEBFF] bg-white px-4 py-3 text-sm font-bold text-[#3A8DFF]"
        >
          <Trash2 size={18} />
          清空故事记忆
        </button>
      </main>
    </div>
  )
}
