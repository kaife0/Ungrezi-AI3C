export type PlanId = 'standard' | 'partnership'

export type Plan = {
  id: PlanId
  label: string
  name: string
  price: string
  gst: string
  total: string
  share: string
  features: string[]
  featured: boolean
}

export const PLANS: Plan[] = [
  {
    id: 'standard',
    label: 'Plan B',
    name: 'Standard Enrolment',
    price: '₹90,000',
    gst: '+ 18% GST (₹16,200)',
    total: '₹1,06,200',
    share: '0% programme revenue share payable to Ungrezi',
    features: [
      'Complete 6-month, 72-session live mentor-led studio programme',
      '5-learner specialist pod with full commercial portfolio development',
      'Cross-studio capstone in Weeks 21–24',
      'No revenue reporting to Ungrezi after the cohort',
    ],
    featured: true,
  },
  {
    id: 'partnership',
    label: 'Plan A',
    name: 'Creator Partnership',
    price: '₹45,000',
    gst: '+ 18% GST (₹8,100)',
    total: '₹53,100',
    share: '30% share on defined covered channels, capped',
    features: [
      'The same 6-month, 72-session live programme, pod and capstone',
      'Share ends at ₹3,00,000 or 24 months, whichever occurs first',
      'Independent freelance work and employment salary excluded per agreement',
      'Subject to a signed Creator Partnership Agreement',
    ],
    featured: false,
  },
]
