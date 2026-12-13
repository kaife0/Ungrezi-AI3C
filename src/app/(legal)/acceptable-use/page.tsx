import type { Metadata } from 'next'
import { PolicyPage } from '@/components/layout/PolicyPage'
import { ACCEPTABLE_USE } from '@/content/legal'

export const metadata: Metadata = {
  title: ACCEPTABLE_USE.title,
  description: ACCEPTABLE_USE.summary,
  alternates: { canonical: '/acceptable-use' },
}

export default function Page() {
  return <PolicyPage policy={ACCEPTABLE_USE} />
}
