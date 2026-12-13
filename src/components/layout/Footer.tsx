import Link from 'next/link'
import { LEGAL_NAV, MAIN_NAV } from '@/config/navigation'
import { SITE_CONFIG } from '@/config/site'
import { Logo } from './Logo'

const { company } = SITE_CONFIG

const CONTACTS = [
  ['General', company.corporateEmail],
  ['Admissions', company.admissionsEmail],
  [company.grievanceOfficerName ? `Grievance Officer, ${company.grievanceOfficerName}` : 'Grievance Officer', company.grievanceEmail],
]

const LINK_GROUPS = [
  { title: 'Programme', links: MAIN_NAV },
  { title: 'Policies', links: LEGAL_NAV },
]

export function Footer() {
  return (
    <footer className="bg-royal-night text-royal-ice">
      <div className="shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <Logo light />
          <address className="max-w-sm text-sm leading-relaxed not-italic">
            <strong className="text-white">{company.legalName}</strong> (Est. Feb 2020)
            <br />
            {company.registeredAddress}
            <br />
            CIN: {company.cin}
            {company.gstin && (
              <>
                <br />
                GSTIN: {company.gstin}
              </>
            )}
          </address>
        </div>
        {LINK_GROUPS.map(({ title, links }) => (
          <nav key={title} aria-label={title} className="lg:col-span-2">
            <h2 className="text-base text-white">{title}</h2>
            <ul className="mt-2">
              {links.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} prefetch={false} className="inline-block py-1.5 hover:text-white hover:underline">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div className="lg:col-span-3">
          <h2 className="text-base text-white">Contact</h2>
          <dl className="mt-3 space-y-3">
            {CONTACTS.map(([label, email]) => (
              <div key={email}>
                <dt className="text-sm">{label}</dt>
                <dd>
                  <a href={`mailto:${email}`} className="font-medium text-white hover:underline">
                    {email}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-sm">{company.supportHours}</p>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="shell flex flex-col gap-2 py-5 text-sm sm:flex-row sm:justify-between">
          <p>© 2020–2026 {company.legalName} All rights reserved.</p>
          <p>Practical skill coaching. Outcomes depend on learner execution.</p>
        </div>
      </div>
    </footer>
  )
}
