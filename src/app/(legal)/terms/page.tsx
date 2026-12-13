import type { Metadata } from 'next'
import { PolicyPage } from '@/components/layout/PolicyPage'
import { TERMS } from '@/content/legal'

export const metadata: Metadata = {
  title: TERMS.title,
  description: TERMS.summary,
  alternates: { canonical: '/terms' },
}

export default function Page() {
  return <PolicyPage policy={TERMS} />
}
