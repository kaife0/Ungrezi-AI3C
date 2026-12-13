'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LEGAL_NAV } from '@/config/navigation'

export function PolicyNav() {
  const pathname = usePathname()
  return (
    <nav aria-label="Policies">
      <ul className="flex flex-wrap gap-x-6 gap-y-1 lg:flex-col">
        {LEGAL_NAV.map(({ href, label }) => {
          const isCurrent = pathname === href
          return (
            <li key={href}>
              <Link
                href={href}
                prefetch={false}
                aria-current={isCurrent ? 'page' : undefined}
                className={`inline-block py-2 ${isCurrent ? 'font-bold text-royal' : 'text-muted hover:text-royal'}`}
              >
                {label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
