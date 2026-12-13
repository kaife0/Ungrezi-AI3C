import { SelectField, TextArea, type Option } from '@/components/ui/Field'
import { PLANS, type PlanId } from '@/content/pricing'
import type { FieldErrors } from '@/lib/validation'

const LAPTOP: Option[] = [
  ['ready', 'Yes, ready now'],
  ['before-start', 'Getting one before the start'],
  ['none', 'No laptop or desktop'],
]
const BROADBAND: Option[] = [
  ['ready', 'Yes, reliable broadband'],
  ['before-start', 'Arranging it before the start'],
  ['mobile-only', 'Mobile data only'],
]
const AVAILABILITY: Option[] = [
  ['8-12+', '8–12 hours or more'],
  ['5-8', '5–8 hours'],
  ['under-5', 'Under 5 hours'],
]
const PLAN_OPTIONS: Option[] = [['undecided', 'Not decided yet'], ...PLANS.map(({ id, label, name }) => [id, `${label}: ${name}`] as const)]

export function DirectFields({ errors, plan = 'undecided' }: { errors: FieldErrors; plan?: PlanId | 'undecided' }) {
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField name="laptop" label="Laptop or desktop" placeholder="Select" options={LAPTOP} error={errors.laptop} />
        <SelectField name="broadband" label="Broadband" placeholder="Select" options={BROADBAND} error={errors.broadband} />
        <SelectField
          name="availability"
          label="Time available each week"
          placeholder="Select"
          options={AVAILABILITY}
          error={errors.availability}
        />
        <SelectField key={plan} name="plan" label="Plan (optional)" options={PLAN_OPTIONS} defaultValue={plan} />
      </div>
      <TextArea
        name="experience"
        label="Your experience and what you want to build"
        maxLength={1000}
        error={errors.experience}
      />
    </>
  )
}
