import type { Metadata } from 'next'
import { PolicyPage } from '@/components/layout/PolicyPage'
import { PRIVACY } from '@/content/legal'

export const metadata: Metadata = {
  title: PRIVACY.title,
  description: PRIVACY.summary,
  alternates: { canonical: '/privacy' },
}

export default function Page() {
  return <PolicyPage policy={PRIVACY} />
}
