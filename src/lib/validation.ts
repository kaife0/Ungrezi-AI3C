const RULES: Record<string, [test: (value: string) => boolean, message: string]> = {
  name: [(v) => v.length >= 2, 'Enter your full name.'],
  mobile: [(v) => /^[6-9]\d{9}$/.test(v), 'Enter a 10-digit Indian mobile number starting with 6, 7, 8 or 9.'],
  email: [(v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), 'Enter a valid email address.'],
  studio: [Boolean, 'Choose a studio.'],
  laptop: [Boolean, 'Tell us about your laptop or desktop.'],
  broadband: [Boolean, 'Tell us about your broadband.'],
  availability: [Boolean, 'Choose your weekly availability.'],
  experience: [(v) => v.length >= 10, 'Write a sentence or two about your experience and goals.'],
  consent: [Boolean, 'Please agree before you continue.'],
}

export type FieldErrors = Record<string, string>

const cleanMobile = (value: string) => value.replace(/\D/g, '').replace(/^(?:91|0)(?=\d{10}$)/, '')

export function readForm(form: HTMLFormElement) {
  const entries = [...new FormData(form)].map(([key, value]) => [key, String(value).trim()])
  const values = Object.fromEntries(entries) as Record<string, string>
  return { ...values, mobile: cleanMobile(values.mobile) } as Record<string, string>
}

export function validate(values: Record<string, string>, fields: readonly string[]): FieldErrors {
  return Object.fromEntries(
    fields.flatMap((field) => {
      const [test, message] = RULES[field]
      return test(values[field] ?? '') ? [] : [[field, message]]
    }),
  )
}
