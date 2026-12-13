import { SectionHeading } from '@/components/ui/SectionHeading'
import { PLANS } from '@/content/pricing'
import { PlanCard } from './PlanCard'

export function Pricing() {
  return (
    <section id="pricing" className="band">
      <div className="shell">
        <SectionHeading title="One programme, two ways to pay">
          Both plans include the same 72 live sessions, pod mentorship and portfolio development. They differ in the upfront
          fee and the revenue share.
        </SectionHeading>
        <div className="mt-9 grid gap-5 lg:grid-cols-2">
          {PLANS.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>
        <p className="mt-7 max-w-4xl leading-relaxed text-muted">
          Live classes run on Google Meet, with shared workspaces on Google Drive. You use third-party AI tools under your own
          accounts, at an indicative cost of ₹800–₹1,500 a month. The ₹149 workshop is a separate fee. It is credited towards
          tuition only if your approved checkout and GST invoice terms confirm it.
        </p>
      </div>
    </section>
  )
}
