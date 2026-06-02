import { useNavigate } from 'react-router-dom'
import { Volume2 } from 'lucide-react'
import HeaderBar from '../components/ui/HeaderBar'

export default function HardwareStorePage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-app-bg text-[#243245]">
      <HeaderBar title="朗读小音箱" subtitle="Story Speaker" onBack={() => navigate(-1)} />
      <main className="space-y-5 px-4 py-5">
        <section className="rounded-[32px] border border-white bg-white/85 p-5 text-center shadow-[0_12px_28px_rgba(77,163,255,0.12)]">
          <div className="mx-auto grid h-28 w-28 place-items-center rounded-[36px] bg-[#FFF2B8] text-[#F5B84B]">
            <Volume2 size={52} />
          </div>
          <h1 className="mt-5 text-2xl font-extrabold">StoryPal 家庭朗读音箱</h1>
          <p className="mt-3 text-sm leading-6 text-[#5F7694]">适合睡前故事、亲子共读和儿童房轻声播放。</p>
          <button className="btn-main mt-5 w-full rounded-full px-4 py-3 text-sm font-bold text-white">
            查看主题套装
          </button>
        </section>
      </main>
    </div>
  )
}
