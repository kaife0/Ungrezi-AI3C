import type { Metadata } from 'next'
import { MobileStickyBar } from '@/components/layout/MobileStickyBar'
import { Capacity } from '@/components/sections/Capacity'
import { Curriculum } from '@/components/sections/Curriculum'
import { Faq } from '@/components/sections/Faq'
import { FinalBanner } from '@/components/sections/FinalBanner'
import { Hero } from '@/components/sections/Hero'
import { Pricing } from '@/components/sections/Pricing'
import { Workbench } from '@/components/sections/Workbench'

export const metadata: Metadata = { alternates: { canonical: '/' } }

export default function HomePage() {
  return (
    <>
      <Hero />
      <Workbench />
      <Capacity />
      <Curriculum />
      <Pricing />
      <Faq />
      <FinalBanner />
      <MobileStickyBar />
    </>
  )
}
