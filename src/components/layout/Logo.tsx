import Link from 'next/link'

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" aria-label="Ungrezi AI3C home" className="flex items-center gap-2.5">
      <span className={`grid size-9 place-items-center rounded-lg ${light ? 'bg-white text-royal' : 'bg-royal text-white'}`}>
        <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
          <path d="M5.5 5.5v7.7a6.5 6.5 0 0 0 13 0V5.5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
          <path d="m12 6.8 3 3.2-3 3.2-3-3.2z" fill="currentColor" />
        </svg>
      </span>
      <span className={`text-lg font-bold tracking-tight whitespace-nowrap ${light ? 'text-white' : 'text-ink'}`}>Ungrezi AI3C</span>
    </Link>
  )
}
