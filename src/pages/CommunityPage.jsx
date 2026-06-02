import { MessageCircle, Star } from 'lucide-react'
import { COMMUNITY_POSTS } from '../data/storyContent'

export default function CommunityPage() {
  return (
    <div className="page-enter px-4 py-5 text-[#243245]">
      <div className="page-section mb-4 flex items-center justify-between">
        <div>
          <p className="text-xs font-bold text-[#3A8DFF]">Story Square</p>
          <h1 className="text-2xl font-extrabold">故事广场</h1>
        </div>
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#FFF2B8] text-2xl">🌈</div>
      </div>

      <div className="page-section page-delay-1 mb-4 grid grid-cols-3 gap-2">
        {['故事分享', '共读技巧', '创作展示'].map((tab) => (
          <button key={tab} className="rounded-full bg-white/80 px-3 py-2 text-xs font-bold text-[#5F7694]">
            {tab}
          </button>
        ))}
      </div>

      <section className="page-section page-delay-2 space-y-3 pb-4">
        {COMMUNITY_POSTS.map((post) => (
          <article key={post.id} className="rounded-[28px] border border-white bg-white/85 p-4 shadow-[0_10px_24px_rgba(77,163,255,0.1)]">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#EAF8FF] text-2xl">{post.avatar}</div>
              <div className="min-w-0 flex-1">
                <h2 className="truncate text-sm font-extrabold">{post.title}</h2>
                <p className="text-xs font-semibold text-[#7A8EA8]">{post.name}</p>
              </div>
            </div>
            <p className="mt-3 text-sm leading-6 text-[#425772]">{post.content}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-[#EDFAE9] px-3 py-1 text-[11px] font-bold text-[#3A8B55]">
                  #{tag}
                </span>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-4 text-xs font-bold text-[#7A8EA8]">
              <span className="flex items-center gap-1"><Star size={14} />{post.likes}</span>
              <span className="flex items-center gap-1"><MessageCircle size={14} />共读回应</span>
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}
