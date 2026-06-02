import { useNavigate } from 'react-router-dom'
import { Mic, Volume2 } from 'lucide-react'
import HeaderBar from '../components/ui/HeaderBar'

export default function DevicePage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-app-bg text-[#243245]">
      <HeaderBar title="朗读设备" subtitle="Read-Aloud Devices" onBack={() => navigate(-1)} />
      <main className="space-y-4 px-4 py-5">
        <section className="rounded-[30px] border border-white bg-white/85 p-5 shadow-[0_12px_28px_rgba(77,163,255,0.12)]">
          <div className="grid h-20 w-20 place-items-center rounded-[28px] bg-[#EAF8FF] text-[#3A8DFF]">
            <Volume2 size={36} />
          </div>
          <h1 className="mt-4 text-2xl font-extrabold">家庭朗读音箱</h1>
          <p className="mt-2 text-sm leading-6 text-[#5F7694]">用于播放睡前故事、亲子共读和科普故事音频。</p>
        </section>
        <button
          onClick={() => navigate('/ai-voice')}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#4DA3FF] px-4 py-3 text-sm font-bold text-white"
        >
          <Mic size={18} />
          打开故事朗读
        </button>
      </main>
    </div>
  )
}
