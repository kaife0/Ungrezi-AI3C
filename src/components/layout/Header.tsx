import Link from 'next/link'
import { CtaButton } from '@/components/ui/CtaButton'
import { MAIN_NAV } from '@/config/navigation'
import { Logo } from './Logo'
import { MobileMenu } from './MobileMenu'

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="shell flex h-16 items-center justify-between gap-3">
        <Logo />
        <nav aria-label="Main" className="hidden gap-9 md:flex">
          {MAIN_NAV.map(({ href, label }) => (
            <Link key={href} href={href} className="py-2 font-medium text-muted transition-colors hover:text-royal">
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-1.5">
          <CtaButton mode="workshop" source="header" label="₹149 workshop" className="min-h-11! px-3! py-2! text-sm! whitespace-nowrap sm:px-4! sm:text-base!" />
          <MobileMenu />
        </div>
      </div>
    </header>
  )
}
