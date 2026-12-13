import Link from 'next/link'
import { buttonStyles } from '@/components/ui/buttonStyles'

export default function NotFound() {
  return (
    <div className="shell py-20 sm:py-32">
      <h1 className="text-4xl sm:text-5xl">This page does not exist</h1>
      <p className="mt-4 mb-7 text-lg text-muted">The link may be old or mistyped.</p>
      <Link href="/" className={buttonStyles()}>
        Go to the home page
      </Link>
    </div>
  )
}
