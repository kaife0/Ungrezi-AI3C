'use client'

import { useState } from 'react'
import { CheckList } from '@/components/ui/CheckList'
import { CtaButton } from '@/components/ui/CtaButton'
import { Tabs } from '@/components/ui/Tabs'
import { PHASES } from '@/content/curriculum'

const ITEMS = PHASES.map(({ id, weeks, shortTitle }) => ({
  id,
  content: (
    <>
      <span className="block text-sm">{weeks}</span>
      <span className="mt-1 block leading-tight font-bold">{shortTitle}</span>
    </>
  ),
}))

export function PhaseExplorer() {
  const [active, setActive] = useState(1)
  const phase = PHASES[active - 1]

  return (
    <div className="mt-9">
      <Tabs
        label="Programme phases"
        idPrefix="phase"
        items={ITEMS}
        active={active}
        onChange={setActive}
        className="grid grid-cols-2 gap-px overflow-hidden rounded-t-xl border border-slate-300 bg-slate-300 sm:grid-cols-3 lg:grid-cols-6"
        tabClassName={(selected) =>
          `flex min-h-20 flex-col p-3.5 text-left transition-colors focus-visible:-outline-offset-4 ${selected ? 'bg-royal text-white' : 'bg-white hover:bg-royal-tint'}`
        }
      />
      <div
        id="phase-panel"
        role="tabpanel"
        aria-labelledby={`phase-tab-${active}`}
        className="grid overflow-hidden rounded-b-xl border border-t-0 border-slate-300 bg-white lg:grid-cols-12"
      >
        <div className="p-5 sm:p-8 lg:col-span-7 lg:min-h-96">
          <p className="text-muted">{phase.sessions}, 18 live hours</p>
          <h3 className="mt-1 text-2xl leading-tight sm:text-3xl">{phase.title}</h3>
          <CheckList items={phase.focus} className="mt-6 text-lg" />
        </div>
        <div className="flex flex-col bg-royal-deep p-5 text-white sm:p-8 lg:col-span-5">
          <p className="text-royal-ice">What you submit for review</p>
          <h4 className="mt-1 text-xl leading-tight font-bold tracking-tight sm:text-2xl">{phase.deliverable.title}</h4>
          <p className="mt-3 leading-relaxed text-royal-ice">{phase.deliverable.description}</p>
          <p className="mt-5 mb-7 border-t border-white/20 pt-4">
            Milestone: <strong>{phase.milestone}</strong>
          </p>
          <CtaButton mode="workshop" source="phase-inspector" variant="light" className="mt-auto w-full" />
        </div>
      </div>
    </div>
  )
}
