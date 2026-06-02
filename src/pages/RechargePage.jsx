import { useNavigate } from 'react-router-dom'
import { Star } from 'lucide-react'
import HeaderBar from '../components/ui/HeaderBar'

const PACKS = [
  { stars: 120, price: '$1.99', bonus: '动物朋友灵感' },
  { stars: 360, price: '$4.99', bonus: '太空冒险灵感' },
  { stars: 800, price: '$9.99', bonus: '亲子共读礼包' },
]

export default function RechargePage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-app-bg text-[#243245]">
      <HeaderBar title="故事星" subtitle="Story Stars" onBack={() => navigate(-1)} />
      <main className="space-y-3 px-4 py-5">
        {PACKS.map((pack) => (
          <article key={pack.stars} className="flex items-center gap-4 rounded-[28px] border border-white bg-white/85 p-4">
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[#FFF2B8] text-[#F5B84B]">
              <Star size={28} />
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-extrabold">{pack.stars} 故事星</h2>
              <p className="text-xs font-semibold text-[#7A8EA8]">{pack.bonus}</p>
            </div>
            <button className="rounded-full bg-[#4DA3FF] px-4 py-2 text-sm font-bold text-white">{pack.price}</button>
          </article>
        ))}
      </main>
    </div>
  )
}
