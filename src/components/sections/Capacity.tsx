'use client'

import { useModal } from '@/components/modal/ModalProvider'
import { PodTable } from '@/components/studio/PodTable'
import { CtaButton } from '@/components/ui/CtaButton'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { getStudio, STUDIOS } from '@/content/studios'

export function Capacity() {
  const { studio: chosen, setStudio } = useModal()
  const selected = chosen && getStudio(chosen)

  return (
    <section id="capacity" className="band">
      <div className="shell">
        <SectionHeading title="Three pods of five. 15 places in Cohort 1.">
          Each pod is capped at 5 learners so mentors can review your work live. These are maximum places, not a count of
          seats left.
        </SectionHeading>
        <div className="mt-9 grid gap-4 md:grid-cols-3 md:gap-5">
          {STUDIOS.map(({ id, pod, name, podSummary }) => {
            const isSelected = id === chosen
            const quiet = isSelected ? 'text-royal-ice' : 'text-muted'
            return (
              <button
                key={id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setStudio(id)}
                className={`grid grid-cols-[minmax(0,1fr)_8.5rem] items-center gap-4 rounded-xl border p-5 text-left transition-colors md:grid-cols-1 md:p-7 ${
                  isSelected ? 'border-royal bg-royal text-white' : 'border-line bg-white hover:border-royal'
                }`}
              >
                <span>
                  <span className={quiet}>{pod}, up to 5 learners</span>
                  <span className="block text-xl font-bold tracking-tight sm:text-2xl">{name}</span>
                  <span className={`mt-1 block ${quiet}`}>{podSummary}</span>
                </span>
                <PodTable selected={isSelected} />
              </button>
            )
          })}
        </div>
        <div className="mt-6 flex flex-col gap-5 border-t border-line pt-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-lg" aria-live="polite">
            {selected ? (
              <>
                <strong>{selected.name}</strong> will be filled in on your form.
              </>
            ) : (
              'Choose a pod to fill it in on your form.'
            )}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <CtaButton mode="workshop" source="capacity" />
            <CtaButton mode="direct" source="capacity" variant="secondary" />
          </div>
        </div>
      </div>
    </section>
  )
}
