import Image from 'next/image'
import { CtaButton } from '@/components/ui/CtaButton'

export function FinalBanner() {
  return (
    <section className="relative overflow-hidden bg-royal text-white">
      <div className="relative h-52 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-1/2">
        <Image src="/media/frame-final.webp" alt="" fill sizes="(min-width: 64rem) 50vw, 100vw" className="object-cover" />
      </div>
      <div className="shell relative">
        <div className="py-12 sm:py-16 lg:w-1/2 lg:py-24 lg:pr-14">
          <h2 className="text-3xl leading-[1.08] sm:text-4xl lg:text-[2.875rem]">See how the programme works before you commit</h2>
          <p className="mt-4 text-lg leading-relaxed">
            Join a live 90-minute Creator Readiness Workshop for ₹149, or send an application for academic eligibility review.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <CtaButton mode="workshop" source="final-banner" variant="light" />
            <CtaButton mode="direct" source="final-banner" variant="ghost" />
          </div>
        </div>
      </div>
    </section>
  )
}
