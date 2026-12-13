'use client'

import type { ReactNode } from 'react'
import { useModal } from '@/components/modal/ModalProvider'
import { AudioSample } from '@/components/studio/AudioSample'
import { ImageComparator } from '@/components/studio/ImageComparator'
import { TextPreview } from '@/components/studio/TextPreview'
import { CtaButton } from '@/components/ui/CtaButton'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Tabs } from '@/components/ui/Tabs'
import { SITE_CONFIG } from '@/config/site'
import { getStudio, STUDIOS, type StudioId } from '@/content/studios'

const DEMOS: Record<StudioId, { view: ReactNode; caption: string }> = {
  visual: { view: <ImageComparator />, caption: 'Drag to compare. AI-generated example, not learner work.' },
  audio: {
    view: <AudioSample />,
    caption: SITE_CONFIG.integrations.audioSampleUrl ? 'Press play to listen.' : 'Static waveform preview, shown for illustration.',
  },
  text: { view: <TextPreview />, caption: 'Example text written for this page, not learner work.' },
}

const ITEMS = STUDIOS.map(({ id, name }) => ({ id, content: name }))

export function Workbench() {
  const { studio: chosen, setStudio } = useModal()
  const studio = getStudio(chosen ?? 'visual')
  const { view, caption } = DEMOS[studio.id]

  return (
    <section id="studios" className="band bg-canvas">
      <div className="shell">
        <SectionHeading title="Three specialist studios, from raw idea to finished asset">
          Pick a studio to see the kind of work you would take from source to final output.
        </SectionHeading>
        <Tabs
          label="Studios"
          idPrefix="studio"
          items={ITEMS}
          active={studio.id}
          onChange={setStudio}
          className="mt-9 grid grid-cols-3 border-b border-slate-300 sm:flex sm:gap-9"
          tabClassName={(selected) =>
            `-mb-px min-h-12 border-b-3 px-1 pb-2 text-sm leading-tight font-semibold sm:text-lg ${selected ? 'border-royal text-royal' : 'border-transparent text-muted hover:text-ink'}`
          }
        />
        <div
          id="studio-panel"
          role="tabpanel"
          aria-labelledby={`studio-tab-${studio.id}`}
          className="mt-7 grid gap-8 lg:grid-cols-12 lg:gap-10"
        >
          <div className="-mx-4 bg-royal-deep p-4 text-white sm:mx-0 sm:rounded-xl sm:p-5 lg:col-span-7">
            {view}
            <p className="mt-3 text-sm text-royal-ice">{caption}</p>
          </div>
          <div className="flex flex-col lg:col-span-5">
            <h3 className="text-2xl sm:text-3xl">{studio.title}</h3>
            <p className="mt-3 text-lg leading-relaxed text-muted">{studio.description}</p>
            <dl className="mt-6 divide-y divide-line border-y border-line">
              <Detail term="You practise">{studio.skills.join(', ')}</Detail>
              <Detail term="You finish">{studio.output}</Detail>
              <Detail term="You share">{studio.collaboration}</Detail>
            </dl>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:mt-auto lg:pt-6">
              <CtaButton mode="workshop" source="studio-bar" studio={studio.id} />
              <CtaButton mode="direct" source="studio-bar" studio={studio.id} variant="secondary" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const Detail = ({ term, children }: { term: string; children: ReactNode }) => (
  <div className="grid grid-cols-[7rem_minmax(0,1fr)] gap-3 py-3.5">
    <dt className="font-semibold">{term}</dt>
    <dd className="text-muted">{children}</dd>
  </div>
)
