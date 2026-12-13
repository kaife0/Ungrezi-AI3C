import { CheckList } from '@/components/ui/CheckList'
import { CtaButton } from '@/components/ui/CtaButton'
import type { Plan } from '@/content/pricing'

const THEMES = {
  featured: { card: 'bg-royal-deep text-white', quiet: 'text-royal-ice', rule: 'border-white/20', list: '[&_svg]:text-royal-sky' },
  plain: { card: 'border border-slate-300 bg-white', quiet: 'text-muted', rule: 'border-line', list: '' },
}

export function PlanCard({ plan }: { plan: Plan }) {
  const { id, name, label, price, gst, total, share, features, featured } = plan
  const theme = THEMES[featured ? 'featured' : 'plain']

  return (
    <article className={`flex flex-col rounded-xl p-6 sm:p-9 ${theme.card}`}>
      <h3 className="text-2xl">{name}</h3>
      <p className={theme.quiet}>{label}</p>
      <p className="mt-6 text-5xl font-extrabold tracking-tight sm:text-6xl">{price}</p>
      <p className={`mt-2 text-lg ${theme.quiet}`}>{gst}</p>
      <p className={`mt-5 border-y py-4 text-lg leading-snug ${theme.rule}`}>
        <strong>{total} total payable</strong>
        <br />
        {share}
      </p>
      <CheckList items={features} className={`mt-6 mb-8 ${theme.list}`} />
      <div className="mt-auto grid gap-3 sm:grid-cols-2">
        <CtaButton mode="workshop" source={`pricing-${id}`} plan={id} variant={featured ? 'light' : 'primary'} />
        <CtaButton mode="direct" source={`pricing-${id}`} plan={id} variant={featured ? 'ghost' : 'secondary'} />
      </div>
    </article>
  )
}
