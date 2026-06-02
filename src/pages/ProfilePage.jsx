import { useNavigate } from 'react-router-dom'
import { BookMarked, ChevronRight, Settings } from 'lucide-react'
import { BOOKSHELF_ITEMS } from '../data/storyContent'

export default function ProfilePage() {
  const navigate = useNavigate()

  return (
    <div className="page-enter px-4 py-5 text-[#243245]">
      <section className="page-section rounded-[30px] border border-white bg-white/85 p-5 shadow-[0_12px_28px_rgba(77,163,255,0.12)]">
        <div className="flex items-center gap-4">
          <div className="grid h-16 w-16 place-items-center rounded-[24px] bg-[#FFF2B8] text-4xl">📚</div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-[#3A8DFF]">My Bookshelf</p>
            <h1 className="text-2xl font-extrabold">我的故事书架</h1>
          </div>
          <button
            onClick={() => navigate('/settings')}
            className="grid h-11 w-11 place-items-center rounded-full bg-[#EAF8FF] text-[#3A8DFF]"
          >
            <Settings size={20} />
          </button>
        </div>
      </section>

      <section className="page-section page-delay-1 mt-5 space-y-3 pb-4">
        {BOOKSHELF_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => navigate('/player', { state: { story: item } })}
            className="flex w-full items-center gap-3 rounded-[28px] border border-white bg-white/82 p-4 text-left shadow-[0_8px_22px_rgba(95,118,148,0.08)]"
          >
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#F5F0FF] text-2xl">{item.icon}</div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 text-sm font-extrabold">
                <BookMarked size={16} className="text-[#A98BFF]" />
                {item.title}
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#EAF8FF]">
                <div className="h-full rounded-full bg-[#5BBE7A]" style={{ width: `${item.progress}%` }} />
              </div>
              <p className="mt-1 text-xs font-semibold text-[#7A8EA8]">{item.count} 个故事 · {item.progress}%</p>
            </div>
            <ChevronRight size={18} className="text-[#9BAFC6]" />
          </button>
        ))}
      </section>
    </div>
  )
}
