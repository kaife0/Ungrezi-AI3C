'use client'

import { useState } from 'react'
import { Tabs } from '@/components/ui/Tabs'
import { TEXT_SAMPLES } from '@/content/studios'

const ITEMS = TEXT_SAMPLES.map(({ label }, id) => ({ id, content: label }))

export function TextPreview() {
  const [active, setActive] = useState(0)
  const { format, note, title, excerpt } = TEXT_SAMPLES[active]

  return (
    <div className="flex flex-col sm:aspect-video">
      <Tabs
        label="Text formats"
        idPrefix="text"
        items={ITEMS}
        active={active}
        onChange={setActive}
        className="flex gap-1"
        tabClassName={(selected) =>
          `min-h-11 rounded-t-lg px-3 text-sm font-semibold sm:px-5 sm:text-base ${selected ? 'bg-white text-ink' : 'text-royal-ice hover:text-white'}`
        }
      />
      <article
        id="text-panel"
        role="tabpanel"
        aria-labelledby={`text-tab-${active}`}
        className="flex flex-1 flex-col justify-center rounded-lg bg-white p-5 text-ink sm:p-8"
      >
        <p className="text-sm text-muted">{format}</p>
        <h4 className="mt-2 text-xl leading-tight font-bold tracking-tight sm:text-2xl">{title}</h4>
        <p className="mt-3 leading-relaxed">{excerpt}</p>
        <p className="mt-5 border-t border-line pt-3 text-sm text-muted">Workflow: {note}</p>
      </article>
    </div>
  )
}
