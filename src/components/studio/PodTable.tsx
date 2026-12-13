const SEATS = [
  [38, 92],
  [66, 142],
  [120, 162],
  [174, 142],
  [202, 92],
]

export function PodTable({ selected }: { selected: boolean }) {
  return (
    <svg viewBox="0 0 240 190" className="w-full" role="img" aria-label="One mentor and five learner places around a table">
      <path d="M72 62h96a10 10 0 0 1 10 10v10a58 52 0 0 1-116 0V72a10 10 0 0 1 10-10Z" className={selected ? 'fill-white/15' : 'fill-royal-tint'} />
      <rect x="88" y="10" width="64" height="38" rx="19" className={selected ? 'fill-white' : 'fill-ink'} />
      <text x="120" y="34" textAnchor="middle" className={`text-sm font-semibold max-md:hidden ${selected ? 'fill-royal' : 'fill-white'}`}>
        Mentor
      </text>
      {SEATS.map(([x, y], i) => (
        <g key={x}>
          <circle cx={x} cy={y} r="18" strokeWidth="2" className={selected ? 'fill-royal stroke-white' : 'fill-white stroke-royal'} />
          <text x={x} y={y + 5} textAnchor="middle" className={`text-sm font-bold max-md:hidden ${selected ? 'fill-white' : 'fill-royal'}`}>
            {i + 1}
          </text>
        </g>
      ))}
    </svg>
  )
}
