import type { MetadataRoute } from 'next'
import { LEGAL_NAV } from '@/config/navigation'
import { SITE_CONFIG } from '@/config/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_CONFIG.url, priority: 1 }, ...LEGAL_NAV.map(({ href }) => ({ url: SITE_CONFIG.url + href, priority: 0.3 }))]
}
