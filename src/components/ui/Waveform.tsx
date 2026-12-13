type Props = { bars: number; grow?: boolean; className?: string }

const barHeight = (i: number) => 14 + Math.abs(Math.sin(i * 0.9) * 0.6 + Math.sin(i * 0.37 + 1) * 0.4) * 76

export function Waveform({ bars, grow = false, className = '' }: Props) {
  const path = Array.from({ length: bars }, (_, i) => {
    const height = Math.round(barHeight(i) * (grow ? 0.2 + (0.8 * i) / bars : 1))
    return `M${i + 0.5} ${50 - height / 2}v${height}`
  }).join('')

  return (
    <svg viewBox={`0 0 ${bars} 100`} preserveAspectRatio="none" aria-hidden="true" className={`size-full text-royal-sky ${className}`}>
      <path d={path} stroke="currentColor" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}
