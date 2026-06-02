import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bell, Globe2, ShieldCheck, Trash2 } from 'lucide-react'
import { clearStoryMemory } from '../api/story'
import HeaderBar from '../components/ui/HeaderBar'
import { AGE_RANGES } from '../data/storyContent'

export default function SettingsPage() {
  const navigate = useNavigate()
  const [ageRange, setAgeRange] = useState('7-12')
  const [communityEnabled, setCommunityEnabled] = useState(true)
  const [bedtimeOnly, setBedtimeOnly] = useState(false)

  return (
    <div className="min-h-screen bg-app-bg text-[#243245]">
      <HeaderBar title="家长设置" subtitle="Parent Settings" onBack={() => navigate(-1)} />
      <main className="space-y-5 px-4 py-5">
        <section className="rounded-[28px] border border-white bg-white/85 p-4">
          <div className="mb-3 flex items-center gap-2 text-base font-bold">
            <ShieldCheck size={18} className="text-[#5BBE7A]" />
            年龄段
          </div>
          <div className="grid grid-cols-3 gap-2">
            {AGE_RANGES.map((item) => (
              <button
                key={item.id}
                onClick={() => setAgeRange(item.id)}
                className={`rounded-2xl px-3 py-3 text-xs font-bold ${
                  ageRange === item.id ? 'bg-[#4DA3FF] text-white' : 'bg-[#EAF8FF] text-[#3A8DFF]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </section>

        <section className="rounded-[28px] border border-white bg-white/85 p-4">
          <SettingRow icon={<Bell size={18} />} title="睡前故事提醒" active={bedtimeOnly} onClick={() => setBedtimeOnly((value) => !value)} />
          <SettingRow icon={<Globe2 size={18} />} title="故事广场入口" active={communityEnabled} onClick={() => setCommunityEnabled((value) => !value)} />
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

function SettingRow({ icon, title, active, onClick }) {
  return (
    <button onClick={onClick} className="flex w-full items-center justify-between py-3 text-left">
      <span className="flex items-center gap-3 text-sm font-bold">
        <span className="text-[#3A8DFF]">{icon}</span>
        {title}
      </span>
      <span className={`h-7 w-12 rounded-full p-1 transition ${active ? 'bg-[#4DA3FF]' : 'bg-[#DDEAF6]'}`}>
        <span className={`block h-5 w-5 rounded-full bg-white transition ${active ? 'translate-x-5' : ''}`} />
      </span>
    </button>
  )
}
