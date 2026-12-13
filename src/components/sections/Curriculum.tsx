import { Collaboration } from '@/components/curriculum/Collaboration'
import { PhaseExplorer } from '@/components/curriculum/PhaseExplorer'
import { WeeklyRhythm } from '@/components/curriculum/WeeklyRhythm'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function Curriculum() {
  return (
    <section id="curriculum" className="band bg-canvas">
      <div className="shell">
        <SectionHeading title="24 weeks in six phases, with something finished in each">
          Production and niche come first, in Weeks 1–12. Monetisation systems, growth engineering and brand partnership
          development follow.
        </SectionHeading>
        <PhaseExplorer />
        <WeeklyRhythm />
        <Collaboration />
      </div>
    </section>
  )
}
