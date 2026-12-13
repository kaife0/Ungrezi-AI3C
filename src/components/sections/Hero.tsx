import { ProgrammeOverview } from '@/components/overview/ProgrammeOverview'
import { VideoPlayer } from '@/components/overview/VideoPlayer'
import { CtaButton } from '@/components/ui/CtaButton'
import { SITE_CONFIG } from '@/config/site'

const { vslEmbedUrl } = SITE_CONFIG.integrations

const FACTS = [
  ['6 months', '24-week structured track'],
  ['72 live sessions', 'Three 90-minute sessions a week'],
  ['5 learners a pod', 'Individual mentor review'],
  ['15 places', 'Cohort 1 maximum, across 3 studios'],
]

export function Hero() {
  return (
    <section className="shell pt-9 pb-14 sm:pt-14 sm:pb-20">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
        <h1 className="text-[2.375rem] leading-[1.03] font-extrabold tracking-[-0.03em] sm:text-6xl lg:col-span-7 lg:text-[4.25rem]">
          Build commercial AI content skills across text, audio and video
        </h1>
        <div className="space-y-6 lg:col-span-5">
          <p className="text-lg leading-relaxed text-muted">
            A live, mentor-led programme in small studio pods. Settle your niche, build a portfolio, then work through
            monetisation systems, content optimisation and brand partnership development.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <CtaButton mode="workshop" source="hero" />
            <CtaButton mode="direct" source="hero" variant="secondary" />
          </div>
        </div>
      </div>
      <dl className="mt-9 grid grid-cols-2 gap-5 border-y border-line py-5 sm:mt-12 lg:grid-cols-4">
        {FACTS.map(([value, label]) => (
          <div key={value} className="flex flex-col-reverse justify-end">
            <dt className="text-sm text-muted sm:text-base">{label}</dt>
            <dd className="text-xl font-bold tracking-tight sm:text-2xl">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-6 overflow-hidden rounded-xl sm:mt-8 sm:rounded-2xl">
        {vslEmbedUrl ? <VideoPlayer url={vslEmbedUrl} /> : <ProgrammeOverview />}
      </div>
    </section>
  )
}
