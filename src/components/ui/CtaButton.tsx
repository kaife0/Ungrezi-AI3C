'use client'

import { useModal, type ModalMode } from '@/components/modal/ModalProvider'
import type { PlanId } from '@/content/pricing'
import type { StudioId } from '@/content/studios'
import { buttonStyles, type ButtonVariant } from './buttonStyles'

const LABELS: Record<ModalMode, string> = {
  workshop: 'Join the ₹149 workshop',
  direct: 'Apply directly',
}

type Props = {
  mode: ModalMode
  source: string
  variant?: ButtonVariant
  studio?: StudioId
  plan?: PlanId
  label?: string
  className?: string
}

export function CtaButton({ mode, source, variant, studio, plan, label = LABELS[mode], className }: Props) {
  const { open } = useModal()
  return (
    <button type="button" className={buttonStyles(variant, className)} onClick={() => open(mode, { source, studio, plan })}>
      {label}
    </button>
  )
}
