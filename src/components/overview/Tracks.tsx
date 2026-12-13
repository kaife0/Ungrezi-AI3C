import { Waveform } from '@/components/ui/Waveform'

const FRAMES = Array.from({ length: 10 }, (_, i) => (i < 4 ? 'storyboard' : 'final'))
const COLUMNS = 30

const TEXT_PATH = Array.from({ length: COLUMNS }, (_, column) => {
  const rows = 2 + Math.floor(column / 8)
  const firstRow = 50 - (rows - 1) * 8
  return Array.from({ length: rows }, (_, row) => `M${column + 0.2} ${firstRow + row * 16}h${0.6 - ((column * 7 + row * 23) % 4) / 10}`).join('')
}).join('')

export const VisualTrack = () => (
  <div className="flex h-full gap-0.5 overflow-hidden">
    {FRAMES.map((frame, i) => (
      <span
        key={i}
        className="h-full min-w-0 flex-1 bg-cover bg-center"
        style={{ backgroundImage: `url(/media/frame-${frame}-thumb.webp)` }}
      />
    ))}
  </div>
)

export const AudioTrack = () => <Waveform bars={96} grow className="px-2 stroke-[1.5px] sm:stroke-[4px] lg:stroke-[5px]" />

export const TextTrack = () => (
  <svg viewBox={`0 0 ${COLUMNS} 100`} preserveAspectRatio="none" className="size-full px-2 stroke-2 text-royal-ice sm:stroke-[5px]">
    <path d={TEXT_PATH} stroke="currentColor" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
  </svg>
)
