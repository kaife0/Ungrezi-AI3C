'use client'

import { useRef, type KeyboardEvent, type ReactNode } from 'react'

type Props<T extends string | number> = {
  label: string
  idPrefix: string
  items: readonly { id: T; content: ReactNode }[]
  active: T
  onChange: (id: T) => void
  className?: string
  tabClassName: (selected: boolean) => string
}

const STEP: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1 }

export function Tabs<T extends string | number>({ label, idPrefix, items, active, onChange, className, tabClassName }: Props<T>) {
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  const onKeyDown = (event: KeyboardEvent) => {
    const current = items.findIndex((item) => item.id === active)
    const target = { Home: 0, End: items.length - 1 }[event.key] ?? (event.key in STEP ? current + STEP[event.key] : null)
    if (target === null) return
    event.preventDefault()
    const next = (target + items.length) % items.length
    onChange(items[next].id)
    refs.current[next]?.focus()
  }

  return (
    <div role="tablist" aria-label={label} className={className} onKeyDown={onKeyDown}>
      {items.map(({ id, content }, index) => (
        <button
          key={id}
          ref={(node) => {
            refs.current[index] = node
          }}
          type="button"
          role="tab"
          id={`${idPrefix}-tab-${id}`}
          aria-controls={`${idPrefix}-panel`}
          aria-selected={id === active}
          tabIndex={id === active ? 0 : -1}
          onClick={() => onChange(id)}
          className={tabClassName(id === active)}
        >
          {content}
        </button>
      ))}
    </div>
  )
}
