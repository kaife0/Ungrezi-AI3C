import { SITE_CONFIG } from '@/config/site'
import type { WorkshopLead } from './leads'

const { razorpayWorkshopUrl, workshopStart } = SITE_CONFIG.integrations

export function razorpayUrl({ name, email, mobile }: WorkshopLead) {
  if (!razorpayWorkshopUrl) return null
  const url = new URL(razorpayWorkshopUrl)
  const prefill = { full_name: name, email, phone: mobile }
  Object.entries(prefill).forEach(([key, value]) => url.searchParams.set(key, value))
  return url.toString()
}

const calendarStamp = (time: number) => new Date(time).toISOString().replace(/[-:]|\.\d{3}/g, '')

export function workshopCalendarUrl() {
  const start = Date.parse(workshopStart)
  if (Number.isNaN(start)) return null
  const end = start + SITE_CONFIG.cohort1.minutesPerSession * 60_000
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: 'AI3C Creator Readiness Workshop',
    details: 'Live 90-minute workshop on Google Meet. Your joining link arrives by email once payment is verified.',
    dates: `${calendarStamp(start)}/${calendarStamp(end)}`,
  })
  return `https://calendar.google.com/calendar/render?${params}`
}
