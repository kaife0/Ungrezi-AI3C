'use client'

import Link from 'next/link'
import { useRef, useState, type FormEvent } from 'react'
import { buttonStyles } from '@/components/ui/buttonStyles'
import { FieldError, SelectField, TextField } from '@/components/ui/Field'
import { SITE_CONFIG } from '@/config/site'
import type { PlanId } from '@/content/pricing'
import { STUDIOS, type StudioId } from '@/content/studios'
import { track } from '@/lib/analytics'
import { submitLead, type Lead } from '@/lib/leads'
import { razorpayUrl } from '@/lib/links'
import { readForm, validate, type FieldErrors } from '@/lib/validation'
import type { Outcome } from './Confirmation'
import { DirectFields } from './DirectFields'
import { useModal, type ModalMode } from './ModalProvider'

const CONTACT_FIELDS = ['name', 'mobile', 'email', 'studio']
const DIRECT_FIELDS = ['laptop', 'broadband', 'availability', 'experience']
const FIELDS: Record<ModalMode, string[]> = {
  workshop: [...CONTACT_FIELDS, 'consent'],
  direct: [...CONTACT_FIELDS, ...DIRECT_FIELDS, 'consent'],
}

const COPY = {
  workshop: {
    intro: 'A live 90-minute session on Google Meet. Share your details, then pay ₹149 on Razorpay.',
    submit: 'Continue to ₹149 payment',
  },
  direct: {
    intro: 'This is an application for academic eligibility review. It is not instant admission or a reserved seat.',
    submit: 'Submit application',
  },
}

const STUDIO_OPTIONS = STUDIOS.map(({ id, name }) => [id, name] as const)

type Props = { mode: ModalMode; plan?: PlanId; onComplete: (outcome: Outcome) => void }

export function LeadForm({ mode, plan, onComplete }: Props) {
  const { studio, setStudio } = useModal()
  const formRef = useRef<HTMLFormElement>(null)
  // Stays the same across retries so duplicates can be spotted.
  const [submissionId] = useState(() => crypto.randomUUID())
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'failed'>('idle')
  const { admissionsEmail } = SITE_CONFIG.company

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return

    const { botcheck, ...values } = readForm(event.currentTarget)
    const found = validate(values, FIELDS[mode])
    setErrors(found)
    const firstInvalid = FIELDS[mode].find((field) => found[field])
    if (firstInvalid) return formRef.current?.querySelector<HTMLElement>(`[name=${firstInvalid}]`)?.focus()
    if (botcheck) return

    const lead = { ...values, type: mode, consent: true } as Lead
    setStatus('sending')
    try {
      await submitLead(lead, submissionId)
    } catch {
      return setStatus('failed')
    }
    if (!formRef.current?.closest('dialog')?.open) return setStatus('idle')
    onComplete(finish(lead))
  }

  return (
    <form
      ref={formRef}
      id="lead-panel"
      role="tabpanel"
      aria-labelledby={`lead-tab-${mode}`}
      noValidate
      onSubmit={handleSubmit}
      className="space-y-4 overflow-y-auto overscroll-contain px-5 pt-4 pb-6 sm:px-7 sm:pb-7"
    >
      <p className="leading-relaxed text-muted">{COPY[mode].intro}</p>
      <TextField name="name" label="Full name" autoComplete="name" error={errors.name} />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          name="mobile"
          label="Mobile / WhatsApp number"
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          placeholder="10 digits"
          error={errors.mobile}
        />
        <TextField name="email" label="Email address" type="email" autoComplete="email" error={errors.email} />
      </div>
      <SelectField
        name="studio"
        label="Preferred studio"
        placeholder="Choose a studio"
        options={STUDIO_OPTIONS}
        value={studio ?? ''}
        onChange={(event) => setStudio((event.target.value || null) as StudioId | null)}
        error={errors.studio}
      />
      {mode === 'direct' && <DirectFields errors={errors} plan={plan} />}
      <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden="true" className="hidden" />
      <div>
        <label className="flex cursor-pointer gap-3 text-sm leading-relaxed">
          <input
            type="checkbox"
            name="consent"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? 'error-consent' : undefined}
            className="mt-0.5 size-5 shrink-0 accent-royal"
          />
          <span>
            I agree to the{' '}
            <Link href="/privacy" target="_blank" className="font-semibold text-royal underline">
              Privacy Policy
            </Link>{' '}
            and to Ungrezi contacting me about this {mode === 'workshop' ? 'registration' : 'application'}.
          </span>
        </label>
        <FieldError name="consent" error={errors.consent} />
      </div>
      {status === 'failed' && (
        <p role="alert" className="rounded-lg bg-red-50 p-3.5 text-sm leading-relaxed text-red-800">
          We could not confirm that your details reached us. No payment has been taken and your entries are still here. Please
          try again, or write to{' '}
          <a href={`mailto:${admissionsEmail}`} className="font-semibold underline">
            {admissionsEmail}
          </a>
          .
        </p>
      )}
      <button type="submit" disabled={status === 'sending'} className={buttonStyles('primary', 'w-full')}>
        {status === 'sending' ? 'Sending…' : status === 'failed' ? 'Try again' : COPY[mode].submit}
      </button>
    </form>
  )
}

function finish(lead: Lead): Outcome {
  if (lead.type === 'direct') {
    track('SubmitApplication', { studio: lead.studio })
    return { type: 'applied' }
  }
  track('Lead', { studio: lead.studio })
  const url = razorpayUrl(lead)
  if (!url) return { type: 'awaiting-link' }
  track('InitiateCheckout', { studio: lead.studio })
  window.location.assign(url)
  return { type: 'redirecting', url }
}
