const KEYS = ['utm_source', 'utm_medium', 'utm_campaign'] as const
const STORAGE_KEY = 'ai3c_utm'

export type Utm = Partial<Record<(typeof KEYS)[number], string>>

export function captureUtm() {
  const params = new URLSearchParams(window.location.search)
  const found = KEYS.flatMap((key) => (params.get(key) ? [[key, params.get(key)!.slice(0, 120)]] : []))
  if (!found.length) return
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(Object.fromEntries(found)))
  } catch {}
}

export function getUtm(): Utm {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? '{}')
  } catch {
    return {}
  }
}
