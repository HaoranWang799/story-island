import { Battery, BookOpen } from 'lucide-react'
import { useL } from '../i18n/useL'

const MOCK_DEVICE_STATUS = {
  connected: true,
  battery: 87,
  mode: '故事朗读',
  personality: '温柔睡前',
  maturity: '适龄内容',
}

export const STAGE_NODES = [
  { id: 'start', label: '故事开头', time: '0:00', startPct: 0 },
  { id: 'quest', label: '遇到问题', time: '2:00', startPct: 25 },
  { id: 'choice', label: '做出选择', time: '4:00', startPct: 50 },
  { id: 'lesson', label: '温暖收尾', time: '6:00', startPct: 75 },
]

const RHYTHM_MODES = [
  { id: 'bedtime', label: '睡前', icon: '☾', aiRecommend: true },
  { id: 'adventure', label: '冒险', icon: '↗', aiRecommend: false },
  { id: 'science', label: '科普', icon: '◎', aiRecommend: false },
  { id: 'retell', label: '复述', icon: '□', aiRecommend: false },
]

const EN = {
  故事朗读: 'Story Reading',
  温柔睡前: 'Gentle Bedtime',
  适龄内容: 'Age-fit Content',
  故事开头: 'Opening',
  遇到问题: 'Problem',
  做出选择: 'Choice',
  温暖收尾: 'Warm Ending',
  睡前: 'Bedtime',
  冒险: 'Adventure',
  科普: 'Science',
  复述: 'Retell',
  正常: 'Normal',
  优秀: 'Excellent',
}

export function getStageIndexByProgress(pct) {
  let idx = 0
  for (let i = STAGE_NODES.length - 1; i >= 0; i--) {
    if (pct >= STAGE_NODES[i].startPct) {
      idx = i
      break
    }
  }
  return idx
}

function ConnectionBatteryPill({ connected, battery }) {
  const L = useL()
  const level = Math.max(0, Math.min(100, Number(battery) || 0))

  return (
    <div className="flex items-center gap-3 px-1 py-0.5">
      <div className={`flex items-center text-xs font-semibold ${connected ? 'text-[#3A8B55]' : 'text-[#B85C5C]'}`}>
        <span className={`mr-1 h-2.5 w-2.5 rounded-full ${connected ? 'bg-[#5BBE7A]' : 'bg-[#FF8A8A]'}`} />
        {connected ? L('已连接', 'Connected') : L('未连接', 'Disconnected')}
      </div>
      <div className="flex items-center text-xs font-semibold text-[#5F7694]">
        <Battery size={14} className="mr-1 text-[#3A8DFF]" />
        {level}%
      </div>
    </div>
  )
}

export function HeaderStatusBar({
  connected = MOCK_DEVICE_STATUS.connected,
  battery = MOCK_DEVICE_STATUS.battery,
  mode = MOCK_DEVICE_STATUS.mode,
  personality = MOCK_DEVICE_STATUS.personality,
  maturity = MOCK_DEVICE_STATUS.maturity,
}) {
  const L = useL()
  return (
    <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 rounded-3xl border border-[#BDEBFF] bg-white/82 px-4 py-3">
      <div className="flex min-w-0 flex-wrap items-center gap-1.5">
        <span className="rounded-full bg-[#EAF8FF] px-2 py-0.5 text-[10px] font-bold text-[#3A8DFF]">✦ {L(mode, EN[mode] || mode)}</span>
        <span className="text-[10px] font-semibold text-[#5F7694]">{L(personality, EN[personality] || personality)}</span>
        <span className="text-[10px] font-semibold text-[#5F7694]">{L(maturity, EN[maturity] || maturity)}</span>
      </div>
      <ConnectionBatteryPill connected={connected} battery={battery} />
    </div>
  )
}

export function SceneTimeline({ stageIndex = 0, onStageChange }) {
  const L = useL()
  return (
    <div className="flex items-start justify-between">
      {STAGE_NODES.map((node, i) => {
        const isActive = i === stageIndex
        return (
          <button key={node.id} onClick={() => onStageChange?.(i)} className="flex min-w-0 flex-1 flex-col items-center gap-1">
            <div className={`h-2 w-2 rounded-full ${isActive ? 'bg-[#4DA3FF]' : 'bg-[#DDEAF6]'}`} />
            <span className={`text-center text-[9px] font-bold ${isActive ? 'text-[#3A8DFF]' : 'text-[#9BAFC6]'}`}>
              {L(node.label, EN[node.label] || node.label)}
            </span>
          </button>
        )
      })}
    </div>
  )
}

export function RhythmModeGrid({ selectedMode, onChange }) {
  const L = useL()
  return (
    <div className="relative z-10 rounded-3xl border border-[#BDEBFF] bg-white/82 p-4">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-bold text-[#243245]">{L('朗读模式', 'Reading Mode')}</p>
        <BookOpen size={18} className="text-[#3A8DFF]" />
      </div>
      <div className="grid grid-cols-4 gap-2">
        {RHYTHM_MODES.map((mode) => {
          const isSelected = selectedMode === mode.id
          return (
            <button
              key={mode.id}
              onClick={() => onChange(mode.id)}
              className={`rounded-2xl px-2 py-3 text-center ${isSelected ? 'bg-[#4DA3FF] text-white' : 'bg-[#EAF8FF] text-[#3A8DFF]'}`}
            >
              <span className="block text-base font-black">{mode.icon}</span>
              <span className="mt-1 block text-[10px] font-bold">{L(mode.label, EN[mode.label] || mode.label)}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function AiParameterCards({ aiIntens, onAiIntensChange, aiFreq, onAiFreqChange }) {
  const L = useL()
  return (
    <div className="relative z-10 grid grid-cols-2 gap-3">
      <SliderCard label={L('表达清晰度', 'Clarity')} value={aiIntens} onChange={onAiIntensChange} suffix="%" />
      <SliderCard label={L('朗读语速', 'Pace')} value={aiFreq} onChange={onAiFreqChange} min={0.7} max={1.2} step={0.1} suffix="x" />
    </div>
  )
}

function SliderCard({ label, value, onChange, min = 0, max = 100, step = 1, suffix }) {
  return (
    <div className="rounded-3xl border border-[#BDEBFF] bg-white/82 p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-bold text-[#5F7694]">{label}</span>
        <span className="text-sm font-black text-[#3A8DFF]">{value}{suffix}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="w-full accent-[#4DA3FF]"
      />
    </div>
  )
}

export function DeviceStatusFooter({ status = '正常', battery = MOCK_DEVICE_STATUS.battery, signal = '优秀' }) {
  const L = useL()
  return (
    <div className="relative z-10 grid grid-cols-3 gap-2">
      <FooterStat label={L('朗读状态', 'Status')} value={L(status, EN[status] || status)} />
      <FooterStat label={L('剩余电量', 'Battery')} value={`${battery}%`} />
      <FooterStat label={L('信号质量', 'Signal')} value={L(signal, EN[signal] || signal)} />
    </div>
  )
}

function FooterStat({ label, value }) {
  return (
    <div className="rounded-2xl border border-[#BDEBFF] bg-white/82 p-3 text-center">
      <div className="text-[10px] font-bold text-[#9BAFC6]">{label}</div>
      <div className="mt-1 text-xs font-black text-[#3A8DFF]">{value}</div>
    </div>
  )
}
