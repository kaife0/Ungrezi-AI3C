import type { Metadata } from 'next'
import { buttonStyles } from '@/components/ui/buttonStyles'
import { SITE_CONFIG } from '@/config/site'
import { workshopCalendarUrl } from '@/lib/links'

export const metadata: Metadata = { title: 'Registration received', robots: { index: false } }

const { schedulerUrl, whatsappOptInUrl } = SITE_CONFIG.integrations

const STEPS = [
  ['We verify your payment', 'Our finance team checks every ₹149 payment directly in Razorpay before confirming a place.'],
  ['You receive joining details', 'Look for an email with your Google Meet link. Check your spam folder too.'],
  ['You join from a laptop or desktop', 'The session is live and lasts 90 minutes. Bring one content idea and any questions.'],
]

const ACTIONS = [
  { url: workshopCalendarUrl(), label: 'Add to Google Calendar' },
  { url: whatsappOptInUrl, label: 'Get WhatsApp reminders (optional)' },
  { url: schedulerUrl, label: 'Book a call with admissions' },
].filter((action) => action.url)

export default function WorkshopConfirmedPage() {
  return (
    <div className="shell grid gap-10 py-12 sm:py-20 lg:grid-cols-12">
      <div className="lg:col-span-6">
        <h1 className="text-4xl leading-[1.05] sm:text-5xl">Registration received — payment verification in progress.</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">
          Joining details will be sent to your email and WhatsApp once confirmed.
        </p>
        {ACTIONS.length > 0 && (
          <div className="mt-7 flex flex-col items-start gap-3">
            {ACTIONS.map(({ url, label }, index) => (
              <a key={label} href={url!} target="_blank" rel="noopener noreferrer" className={buttonStyles(index ? 'secondary' : 'primary')}>
                {label}
              </a>
            ))}
          </div>
        )}
      </div>
      <div className="lg:col-span-5 lg:col-start-8">
        <h2 className="text-2xl">What happens next</h2>
        <ol className="mt-4 divide-y divide-line border-y border-line">
          {STEPS.map(([title, body]) => (
            <li key={title} className="py-5">
              <h3 className="text-lg">{title}</h3>
              <p className="mt-1 leading-relaxed text-muted">{body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-muted">
          Need help? Write to{' '}
          <a href={`mailto:${SITE_CONFIG.company.admissionsEmail}`} className="font-semibold text-royal underline">
            {SITE_CONFIG.company.admissionsEmail}
          </a>
        </p>
      </div>
    </div>
  )
}
