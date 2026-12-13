export type Phase = {
  id: number
  weeks: string
  sessions: string
  shortTitle: string
  title: string
  milestone: string
  focus: string[]
  deliverable: { title: string; description: string }
}

export const PHASES: Phase[] = [
  {
    id: 1,
    weeks: 'Weeks 1–4',
    sessions: 'Sessions 1–12',
    shortTitle: 'Foundations and niche',
    title: 'Studio Foundations & Niche Lock-In',
    milestone: 'Niche and workflow lock',
    focus: [
      'Master core AI studio workflows, prompt repeatability and workstation setup in your chosen discipline',
      'Audit audience segments to settle your target niche, format and positioning early',
      'Set up clean production files and commercial originality guardrails from Week 1',
    ],
    deliverable: {
      title: 'Locked content niche and reproducible studio system',
      description:
        'A niche thesis, an audience positioning brief and baseline production samples that show repeatable prompt and workflow control.',
    },
  },
  {
    id: 2,
    weeks: 'Weeks 5–8',
    sessions: 'Sessions 13–24',
    shortTitle: 'Production mastery',
    title: 'Production Mastery',
    milestone: 'Commercial-quality sample',
    focus: [
      'Direct consistent output across a full piece, not only a single good generation',
      'Build an edit, mix or revision pass that brings raw output up to a client brief',
      'Work through mentor critique and document what changed between versions',
    ],
    deliverable: {
      title: 'First finished studio piece',
      description:
        'One complete film, track or long-form text produced to a written brief, submitted with its source files and revision notes.',
    },
  },
  {
    id: 3,
    weeks: 'Weeks 9–12',
    sessions: 'Sessions 25–36',
    shortTitle: 'System and asset launch',
    title: 'Production System & Asset Launch',
    milestone: 'Portfolio published',
    focus: [
      'Turn your workflow into a documented system with templates, naming and quality checks',
      'Plan a content calendar you can sustain within your weekly studio hours',
      'Publish a first set of assets with clear AI disclosure and rights records',
    ],
    deliverable: {
      title: 'Published asset set and production playbook',
      description:
        'A small body of published work with the playbook behind it, so that each format can be repeated on schedule.',
    },
  },
  {
    id: 4,
    weeks: 'Weeks 13–16',
    sessions: 'Sessions 37–48',
    shortTitle: 'Monetisation systems',
    title: 'Monetisation Systems & Market Activation',
    milestone: 'Offer and rate card',
    focus: [
      'Compare income models for creators: services, licensing, products and channel income',
      'Define a service offer with scope, pricing logic, usage rights and delivery terms',
      'Practise outreach, discovery calls and proposals with mentor feedback',
    ],
    deliverable: {
      title: 'Market-ready offer pack',
      description:
        'A reviewed service offer, rate card, sample proposal and outreach sequence for your chosen niche.',
    },
  },
  {
    id: 5,
    weeks: 'Weeks 17–20',
    sessions: 'Sessions 49–60',
    shortTitle: 'Growth engineering',
    title: 'Growth Engineering & Content Optimisation',
    milestone: 'Optimisation report',
    focus: [
      'Read platform analytics and choose the few measures that matter for your format',
      'Run structured tests on hooks, packaging, length and publishing rhythm',
      'Adapt one core asset into several platform formats without losing quality',
    ],
    deliverable: {
      title: 'Content experiment report',
      description:
        'A documented round of tests with the question, the change, the result and the next decision for each one.',
    },
  },
  {
    id: 6,
    weeks: 'Weeks 21–24',
    sessions: 'Sessions 61–72',
    shortTitle: 'Brand partnerships',
    title: 'Brand Partnership Development, Sponsorship Packaging & Negotiation',
    milestone: 'Joint studio capstone',
    focus: [
      'Build a media kit and sponsorship package around your portfolio and audience',
      'Rehearse negotiation on scope, usage rights, disclosure and payment terms',
      'Produce a joint release with learners from the other two studios',
    ],
    deliverable: {
      title: 'Cross-studio capstone and partnership kit',
      description:
        'A joint campaign package with your media kit, sponsorship deck and a clear record of your own contribution.',
    },
  },
]

export const WEEKLY_RHYTHM = [
  { session: 'Session A', title: 'Strategy and tech' },
  { session: 'Session B', title: 'Studio production lab' },
  { session: 'Session C', title: 'Live critique and review' },
]

export const COLLABORATION = [
  {
    studio: 'Music & Audio',
    title: 'Original track and sonic identity',
    description: 'Composes the original AI song, vocal arrangement and -14 LUFS commercial master.',
    handoff: 'Hands over the master audio',
  },
  {
    studio: 'Visual & Video',
    title: '4K music video and visual cut',
    description: 'Directs lip-synced scenes and consistent characters, then delivers the 4K video cut.',
    handoff: 'Hands over the 4K cut',
  },
  {
    studio: 'Text & Knowledge',
    title: 'Launch scripts and campaign copy',
    description: 'Writes release hooks, the creator story, a newsletter campaign and the sponsor deck.',
    handoff: 'Prepares distribution',
  },
]
