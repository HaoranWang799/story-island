import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Mic, Play, Square } from 'lucide-react'
import HeaderBar from '../components/ui/HeaderBar'
import { TODAY_STORY, VOICE_PRESETS } from '../data/storyContent'

export default function AIVoicePage() {
  const navigate = useNavigate()
  const [voiceMode, setVoiceMode] = useState('gentle')
  const [playing, setPlaying] = useState(false)

  const activePreset = useMemo(
    () => VOICE_PRESETS.find((item) => item.id === voiceMode) || VOICE_PRESETS[0],
    [voiceMode]
  )

  const toggleRead = () => {
    if (!window.speechSynthesis) return
    window.speechSynthesis.cancel()
    if (playing) {
      setPlaying(false)
      return
    }

    const utterance = new SpeechSynthesisUtterance(`${TODAY_STORY.title}。${TODAY_STORY.text} ${TODAY_STORY.lesson}`)
    utterance.lang = 'zh-CN'
    utterance.rate = voiceMode === 'adventure' ? 1.05 : 0.86
    utterance.pitch = voiceMode === 'curious' ? 1.08 : 1
    utterance.onend = () => setPlaying(false)
    setPlaying(true)
    window.speechSynthesis.speak(utterance)
  }

  return (
    <div className="min-h-screen bg-app-bg text-[#243245]">
      <HeaderBar title="故事朗读" subtitle="Read Aloud" onBack={() => navigate(-1)} />
      <main className="space-y-5 px-4 py-5">
        <section className="rounded-[28px] border border-white bg-white/85 p-5 shadow-[0_12px_28px_rgba(77,163,255,0.12)]">
          <div className="mx-auto grid h-24 w-24 place-items-center rounded-[32px] bg-[#FFF2B8] text-5xl">
            {activePreset.icon}
          </div>
          <h1 className="mt-4 text-center text-xl font-extrabold">{activePreset.title}</h1>
          <p className="mt-2 text-center text-sm font-semibold text-[#5F7694]">{activePreset.desc}</p>
          <button
            onClick={toggleRead}
            className="btn-main mt-5 flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-bold text-white"
          >
            {playing ? <Square size={18} /> : <Play size={18} />}
            {playing ? '停止朗读' : '朗读今日故事'}
          </button>
        </section>

        <section className="space-y-3">
          <div className="flex items-center gap-2 text-base font-bold">
            <Mic size={18} className="text-[#3A8DFF]" />
            朗读模式
          </div>
          <div className="grid gap-3">
            {VOICE_PRESETS.map((preset) => (
              <button
                key={preset.id}
                onClick={() => setVoiceMode(preset.id)}
                className={`flex items-center gap-3 rounded-3xl border p-4 text-left ${
                  voiceMode === preset.id
                    ? 'border-[#4DA3FF] bg-[#EAF8FF]'
                    : 'border-white bg-white/75'
                }`}
              >
                <span className="text-2xl">{preset.icon}</span>
                <span className="flex-1">
                  <span className="block text-sm font-extrabold">{preset.title}</span>
                  <span className="mt-1 block text-xs font-semibold text-[#5F7694]">{preset.desc}</span>
                </span>
              </button>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
