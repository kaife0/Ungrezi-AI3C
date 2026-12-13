import { SITE_CONFIG } from '@/config/site'
import type { PlanId } from '@/content/pricing'
import type { StudioId } from '@/content/studios'
import { getUtm, type Utm } from './utm'

type Contact = { name: string; mobile: string; email: string; studio: StudioId; consent: true }

export type WorkshopLead = Contact & { type: 'workshop' }
export type DirectLead = Contact & {
  type: 'direct'
  laptop: string
  broadband: string
  availability: string
  experience: string
  plan: PlanId | 'undecided'
}
export type Lead = WorkshopLead | DirectLead
export type LeadPayload = Lead & Utm & { submissionId: string; timestamp: string }

const WEB3FORMS_URL = 'https://api.web3forms.com/submit'
const { formEndpoint, web3formsKey } = SITE_CONFIG.integrations

// A custom endpoint receives the plain LeadPayload; Web3Forms needs its key and a subject.
const buildRequest = (payload: LeadPayload) =>
  formEndpoint
    ? { url: formEndpoint, body: payload }
    : {
        url: WEB3FORMS_URL,
        body: {
          ...payload,
          access_key: web3formsKey,
          subject: `AI3C ${payload.type === 'workshop' ? 'workshop registration' : 'direct application'}: ${payload.name}`,
          from_name: 'AI3C website',
          replyto: payload.email,
        },
      }

export async function submitLead(lead: Lead, submissionId: string) {
  if (!formEndpoint && !web3formsKey) throw new Error('No lead destination is configured')

  const { url, body } = buildRequest({ ...lead, ...getUtm(), submissionId, timestamp: new Date().toISOString() })
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(15_000),
  })
  const result = await response.json().catch(() => null)
  if (!response.ok || result?.success === false) throw new Error('Lead submission failed')
}
