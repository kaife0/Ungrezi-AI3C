type EventName = 'CTAClick' | 'Lead' | 'SubmitApplication' | 'InitiateCheckout'

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void
    gtag?: (...args: unknown[]) => void
  }
}

export function track(event: EventName, params: Record<string, string> = {}) {
  window.fbq?.(event === 'CTAClick' ? 'trackCustom' : 'track', event, params)
  window.gtag?.('event', event, params)
}
