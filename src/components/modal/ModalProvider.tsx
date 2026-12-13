'use client'

import dynamic from 'next/dynamic'
import { createContext, use, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { PlanId } from '@/content/pricing'
import type { StudioId } from '@/content/studios'
import { track } from '@/lib/analytics'

const loadModal = () => import('./ConversionModal')
const ConversionModal = dynamic(loadModal, { ssr: false })

export type ModalMode = 'workshop' | 'direct'
type OpenOptions = { source: string; studio?: StudioId; plan?: PlanId }
type ModalState = { isOpen: boolean; mode: ModalMode; plan?: PlanId }

type ModalContextValue = {
  studio: StudioId | null
  setStudio: (studio: StudioId | null) => void
  open: (mode: ModalMode, options: OpenOptions) => void
}

const ModalContext = createContext<ModalContextValue | null>(null)

export function useModal() {
  const context = use(ModalContext)
  if (!context) throw new Error('useModal must be used inside ModalProvider')
  return context
}

export function ModalProvider({ children }: { children: ReactNode }) {
  const [studio, setStudio] = useState<StudioId | null>(null)
  const [modal, setModal] = useState<ModalState | null>(null)

  useEffect(() => void loadModal(), [])

  const open = useCallback((mode: ModalMode, { source, studio: preselected, plan }: OpenOptions) => {
    track('CTAClick', { mode, source })
    if (preselected) setStudio(preselected)
    setModal({ isOpen: true, mode, plan })
  }, [])

  const close = useCallback(() => setModal((current) => current && { ...current, isOpen: false }), [])
  const value = useMemo(() => ({ studio, setStudio, open }), [studio, open])

  return (
    <ModalContext value={value}>
      {children}
      {modal && <ConversionModal {...modal} onModeChange={(mode) => setModal({ ...modal, mode })} onClose={close} />}
    </ModalContext>
  )
}
