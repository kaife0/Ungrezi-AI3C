import type { Metadata, Viewport } from 'next'
import { Hanken_Grotesk } from 'next/font/google'
import { Analytics } from '@/components/layout/Analytics'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { ModalProvider } from '@/components/modal/ModalProvider'
import { SITE_CONFIG } from '@/config/site'
import './globals.css'

const hanken = Hanken_Grotesk({ subsets: ['latin', 'latin-ext'], variable: '--font-hanken', display: 'swap' })

const title = 'Ungrezi AI3C: live AI content creation programme'
const description =
  'Build commercial AI content skills across text, audio and video. 72 live mentor-led sessions over 24 weeks in pods of 5 learners.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: { default: title, template: `%s | ${SITE_CONFIG.company.brandName}` },
  description,
  openGraph: { title, description, siteName: SITE_CONFIG.company.brandName, locale: 'en_IN', type: 'website' },
  twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = { themeColor: '#ffffff' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={hanken.variable} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="sr-only z-50 bg-royal px-4 py-3 text-white focus:not-sr-only focus:fixed focus:top-2 focus:left-2">
          Skip to content
        </a>
        <ModalProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </ModalProvider>
        <Analytics />
      </body>
    </html>
  )
}
