import { BarChart2, BookOpen, CalendarCheck, Star } from 'lucide-react'
import { READING_STATS } from '../data/storyContent'

export default function HealthPage() {
  const maxMinutes = Math.max(...READING_STATS.weekly.map((item) => item.minutes))

  return (
    <div className="page-enter px-4 py-5 text-[#243245]">
      <div className="page-section mb-5">
        <p className="text-xs font-bold text-[#3A8DFF]">Reading Growth</p>
        <h1 className="text-2xl font-extrabold">阅读成长记录</h1>
      </div>

      <section className="page-section rounded-[30px] border border-white bg-white/85 p-5 shadow-[0_12px_28px_rgba(77,163,255,0.12)]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-[#5F7694]">成长分</p>
            <div className="mt-1 text-5xl font-black text-[#3A8DFF]">{READING_STATS.score}</div>
          </div>
          <div className="grid h-20 w-20 place-items-center rounded-[28px] bg-[#FFF2B8] text-4xl">⭐</div>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-2">
          <Stat icon={<BookOpen size={16} />} label="今日阅读" value={`${READING_STATS.minutesToday} 分`} />
          <Stat icon={<CalendarCheck size={16} />} label="连续天数" value={`${READING_STATS.streakDays} 天`} />
          <Stat icon={<Star size={16} />} label="偏好主题" value={READING_STATS.favoriteTheme} />
        </div>
      </section>

      <section className="page-section page-delay-1 mt-5 rounded-[30px] border border-white bg-white/80 p-5">
        <div className="mb-4 flex items-center gap-2 text-base font-bold">
          <BarChart2 size={18} className="text-[#5BBE7A]" />
          本周阅读
        </div>
        <div className="flex h-40 items-end gap-3">
          {READING_STATS.weekly.map((item) => (
            <div key={item.day} className="flex flex-1 flex-col items-center gap-2">
              <div className="flex h-28 w-full items-end rounded-full bg-[#EAF8FF] p-1">
                <div
                  className="w-full rounded-full bg-[#4DA3FF]"
                  style={{ height: `${Math.max(18, (item.minutes / maxMinutes) * 100)}%` }}
                />
              </div>
              <span className="text-xs font-bold text-[#7A8EA8]">{item.day}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="page-section page-delay-2 mt-5 rounded-[30px] border border-white bg-white/80 p-5">
        <h2 className="text-base font-bold">成长建议</h2>
        <div className="mt-3 space-y-3 text-sm leading-6 text-[#425772]">
          <p>睡前 15 分钟共读可以继续保持。</p>
          <p>本周加入一次“开头、经过、结尾”复述练习。</p>
          <p>让孩子选择一个角色下一步怎么做，能提升参与感。</p>
        </div>
      </section>
    </div>
  )
}

function Stat({ icon, label, value }) {
  return (
    <div className="rounded-3xl bg-[#F8FCFF] p-3">
      <div className="text-[#3A8DFF]">{icon}</div>
      <div className="mt-2 text-[11px] font-semibold text-[#7A8EA8]">{label}</div>
      <div className="mt-1 truncate text-sm font-extrabold">{value}</div>
    </div>
  )
}
