import { CtaButton } from '@/components/ui/CtaButton'

export function MobileStickyBar() {
  return (
    <div className="sticky bottom-0 z-30 grid grid-cols-2 gap-2.5 border-t border-line bg-white px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] md:hidden">
      <CtaButton mode="workshop" source="mobile-bar" label="₹149 workshop" className="px-2!" />
      <CtaButton mode="direct" source="mobile-bar" variant="secondary" className="px-2!" />
    </div>
  )
}
