import type { Metadata } from 'next'
import { PolicyPage } from '@/components/layout/PolicyPage'
import { REFUND } from '@/content/legal'

export const metadata: Metadata = {
  title: REFUND.title,
  description: REFUND.summary,
  alternates: { canonical: '/refund-policy' },
}

export default function Page() {
  return <PolicyPage policy={REFUND} />
}
