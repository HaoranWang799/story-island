import { ShoppingBag, Star } from 'lucide-react'
import { THEME_PACKS } from '../data/storyContent'

export default function ShopPage() {
  return (
    <div className="page-enter px-4 py-5 text-[#243245]">
      <div className="page-section mb-5 flex items-center justify-between">
        <div>
          <p className="text-xs font-bold text-[#3A8DFF]">Theme Packs</p>
          <h1 className="text-2xl font-extrabold">故事商店</h1>
        </div>
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#FFF2B8] text-[#F5B84B]">
          <ShoppingBag size={26} />
        </div>
      </div>

      <section className="page-section page-delay-1 space-y-3">
        {THEME_PACKS.map((pack) => (
          <article key={pack.id} className="rounded-[30px] border border-white bg-white/85 p-5 shadow-[0_12px_28px_rgba(77,163,255,0.12)]">
            <div className="flex items-start gap-4">
              <div className="grid h-16 w-16 shrink-0 place-items-center rounded-[24px] bg-[#EAF8FF] text-4xl">{pack.icon}</div>
              <div className="min-w-0 flex-1">
                <h2 className="text-lg font-extrabold">{pack.title}</h2>
                <p className="mt-2 text-sm leading-6 text-[#5F7694]">{pack.desc}</p>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="flex items-center gap-1 rounded-full bg-[#FFF2B8] px-3 py-1 text-xs font-bold text-[#7A5C12]">
                <Star size={14} />
                {pack.price}
              </span>
              <button className="rounded-full bg-[#4DA3FF] px-4 py-2 text-sm font-bold text-white">
                加入书架
              </button>
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}
