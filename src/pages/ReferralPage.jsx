import { useNavigate } from 'react-router-dom'
import { Gift, Users } from 'lucide-react'
import HeaderBar from '../components/ui/HeaderBar'

export default function ReferralPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-app-bg text-[#243245]">
      <HeaderBar title="邀请共读" subtitle="Invite" onBack={() => navigate(-1)} />
      <main className="space-y-5 px-4 py-5">
        <section className="rounded-[32px] border border-white bg-white/85 p-5 text-center shadow-[0_12px_28px_rgba(77,163,255,0.12)]">
          <div className="mx-auto grid h-24 w-24 place-items-center rounded-[32px] bg-[#EDFAE9] text-[#5BBE7A]">
            <Users size={46} />
          </div>
          <h1 className="mt-5 text-2xl font-extrabold">一起建一座故事岛</h1>
          <p className="mt-3 text-sm leading-6 text-[#5F7694]">邀请家人加入亲子共读，解锁动物朋友主题灵感。</p>
          <button className="btn-main mt-5 flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-bold text-white">
            <Gift size={18} />
            生成邀请
          </button>
        </section>
      </main>
    </div>
  )
}
