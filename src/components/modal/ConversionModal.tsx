'use client'

import { useEffect, useRef, useState } from 'react'
import { Tabs } from '@/components/ui/Tabs'
import type { PlanId } from '@/content/pricing'
import { Confirmation, type Outcome } from './Confirmation'
import { LeadForm } from './LeadForm'
import type { ModalMode } from './ModalProvider'

const MODES = [
  { id: 'workshop', content: '₹149 workshop' },
  { id: 'direct', content: 'Direct application' },
] as const

const TITLES: Record<ModalMode, string> = {
  workshop: 'AI3C Creator Readiness Workshop',
  direct: 'Apply to Cohort 1',
}

type Props = {
  isOpen: boolean
  mode: ModalMode
  plan?: PlanId
  onModeChange: (mode: ModalMode) => void
  onClose: () => void
}

export default function ConversionModal({ isOpen, mode, plan, onModeChange, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const [outcome, setOutcome] = useState<Outcome | null>(null)

  useEffect(() => {
    const dialog = ref.current
    if (isOpen && !dialog?.open) dialog?.showModal()
    if (!isOpen && dialog?.open) dialog.close()
  }, [isOpen])

  const handleClose = () => {
    setOutcome(null)
    onClose()
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby="modal-title"
      onClose={handleClose}
      onMouseDown={(event) => event.target === event.currentTarget && ref.current?.close()}
      className="mx-auto mt-auto mb-0 max-h-[94dvh] w-full max-w-none overflow-hidden rounded-t-2xl bg-white text-ink sm:my-auto sm:max-w-xl sm:rounded-2xl"
    >
      <div className="flex max-h-[94dvh] flex-col">
        <div className="flex items-start justify-between gap-4 px-5 pt-5 sm:px-7 sm:pt-6">
          <h2 id="modal-title" className="text-xl sm:text-2xl">
            {TITLES[mode]}
          </h2>
          <button
            type="button"
            aria-label="Close"
            onClick={() => ref.current?.close()}
            className="-mt-2 -mr-2 grid size-11 shrink-0 place-items-center rounded-lg text-muted hover:bg-canvas hover:text-ink"
          >
            <svg viewBox="0 0 24 24" className="size-6" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        {outcome ? (
          <Confirmation outcome={outcome} onClose={() => ref.current?.close()} />
        ) : (
          <>
            <Tabs
              label="Choose how to join"
              idPrefix="lead"
              items={MODES}
              active={mode}
              onChange={onModeChange}
              className="mx-5 mt-4 grid grid-cols-2 gap-1 rounded-lg bg-royal-tint p-1 sm:mx-7"
              tabClassName={(selected) =>
                `min-h-11 rounded-md px-2 text-sm font-semibold sm:text-base ${selected ? 'bg-royal text-white' : 'text-royal hover:bg-royal-ice/50'}`
              }
            />
            <LeadForm mode={mode} plan={plan} onComplete={setOutcome} />
          </>
        )}
      </div>
    </dialog>
  )
}
