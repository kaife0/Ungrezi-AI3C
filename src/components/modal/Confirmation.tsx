import { buttonStyles } from '@/components/ui/buttonStyles'
import { SITE_CONFIG } from '@/config/site'

export type Outcome = { type: 'redirecting'; url: string } | { type: 'awaiting-link' } | { type: 'applied' }

const COPY: Record<Outcome['type'], { title: string; body: string }> = {
  redirecting: {
    title: 'Details received. Opening Razorpay…',
    body: 'Complete the ₹149 payment on Razorpay. If the page does not open, use the button below.',
  },
  'awaiting-link': {
    title: 'Details received',
    body: 'Our admissions team will email your ₹149 payment link. Your place is confirmed only after payment is verified.',
  },
  applied: {
    title: 'Application received',
    body: 'Your application now goes to academic eligibility review. This is not instant admission or a reserved seat, and no tuition payment is due now. Our admissions team will contact you about a 1-on-1 qualification call.',
  },
}

export function Confirmation({ outcome, onClose }: { outcome: Outcome; onClose: () => void }) {
  const { title, body } = COPY[outcome.type]
  return (
    <div role="status" className="space-y-4 px-5 pt-3 pb-6 sm:px-7 sm:pb-7">
      <p className="text-lg font-semibold text-royal">{title}</p>
      <p className="leading-relaxed text-muted">{body}</p>
      <p className="text-sm text-muted">
        Questions? Write to{' '}
        <a className="font-semibold text-royal underline" href={`mailto:${SITE_CONFIG.company.admissionsEmail}`}>
          {SITE_CONFIG.company.admissionsEmail}
        </a>
      </p>
      {outcome.type === 'redirecting' ? (
        <a href={outcome.url} className={buttonStyles('primary', 'w-full')}>
          Continue to payment
        </a>
      ) : (
        <button type="button" onClick={onClose} className={buttonStyles('primary', 'w-full')}>
          Done
        </button>
      )}
    </div>
  )
}
