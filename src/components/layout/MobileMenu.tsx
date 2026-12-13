'use client'

import Link from 'next/link'
import { useState } from 'react'
import { MAIN_NAV } from '@/config/navigation'

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const close = () => setIsOpen(false)

  return (
    <div className="md:hidden" onKeyDown={(event) => event.key === 'Escape' && close()}>
      <button
        type="button"
        aria-label="Menu"
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        onClick={() => setIsOpen(!isOpen)}
        className="-mr-2 grid size-11 place-items-center rounded-lg"
      >
        <svg viewBox="0 0 24 24" className="size-6" fill="none" aria-hidden="true">
          <path d={isOpen ? 'M6 6l12 12M18 6 6 18' : 'M4 8h16M4 16h16'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
      {isOpen && (
        <nav id="mobile-menu" aria-label="Main" className="absolute inset-x-0 top-full border-y border-line bg-white shadow-lg">
          {MAIN_NAV.map(({ href, label }) => (
            <Link key={href} href={href} onClick={close} className="shell block border-b border-line py-4 text-lg font-semibold last:border-0">
              {label}
            </Link>
          ))}
        </nav>
      )}
    </div>
  )
}
