const BASE =
  'inline-flex min-h-12 items-center justify-center rounded-lg px-5 py-3 text-center text-base font-semibold leading-tight transition-colors disabled:cursor-wait disabled:opacity-60'

const VARIANTS = {
  primary: 'bg-royal text-white hover:bg-royal-hover',
  secondary: 'border border-royal bg-white text-royal hover:bg-royal-tint',
  light: 'bg-white text-ink hover:bg-royal-tint',
  ghost: 'border border-white/45 text-white hover:bg-white/10',
}

export type ButtonVariant = keyof typeof VARIANTS

export const buttonStyles = (variant: ButtonVariant = 'primary', extra = '') => `${BASE} ${VARIANTS[variant]} ${extra}`
