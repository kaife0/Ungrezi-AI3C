import { PolicyNav } from '@/components/layout/PolicyNav'
import { SITE_CONFIG } from '@/config/site'

const { grievanceEmail, legalName, supportHours } = SITE_CONFIG.company

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="shell grid gap-8 py-10 sm:py-16 lg:grid-cols-12">
      <div className="lg:col-span-3">
        <PolicyNav />
      </div>
      <div className="max-w-prose lg:col-span-8">
        {children}
        <p className="mt-12 border-t border-line pt-6 leading-relaxed text-muted">
          Questions about this policy? Write to {legalName} at{' '}
          <a href={`mailto:${grievanceEmail}`} className="font-semibold text-royal underline">
            {grievanceEmail}
          </a>
          . Support hours: {supportHours}.
        </p>
      </div>
    </div>
  )
}
