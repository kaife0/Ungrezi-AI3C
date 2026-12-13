export const STUDIO_IDS = ['visual', 'audio', 'text'] as const
export type StudioId = (typeof STUDIO_IDS)[number]

export type Studio = {
  id: StudioId
  pod: string
  name: string
  title: string
  podSummary: string
  description: string
  skills: string[]
  output: string
  collaboration: string
}

export const STUDIOS: Studio[] = [
  {
    id: 'visual',
    pod: 'Pod 1',
    name: 'Visual & Video',
    title: 'AI Visual & Video Direction',
    podSummary: '4K video, reels and commercial ads',
    description:
      'Turn rough storyboards into character-consistent 4K commercial videos, AI music videos and brand reels.',
    skills: ['Consistent characters', 'camera and motion control', '60-second commercial film'],
    output: 'A 60-second commercial spec ad or a full AI video song visual',
    collaboration: 'Direct visuals for Music & Audio studio releases',
  },
  {
    id: 'audio',
    pod: 'Pod 2',
    name: 'Music & Audio',
    title: 'AI Music & Audio Production',
    podSummary: 'Original AI songs, voice and sonic branding',
    description:
      'Compose original AI songs, commercial sonic logos, multilingual voiceovers and broadcast-mastered podcasts.',
    skills: ['Original AI songs', 'multilingual voice', '-14 LUFS mastering'],
    output: 'A mastered original track, brand jingle or podcast episode',
    collaboration: 'Pair your track with the Visual studio for a full AI video song',
  },
  {
    id: 'text',
    pod: 'Pod 3',
    name: 'Text & Knowledge',
    title: 'AI Text & Knowledge Systems',
    podSummary: 'Research articles, scripts and newsletters',
    description:
      'Build source-grounded research articles, structured video scripts, newsletters and launch marketing funnels.',
    skills: ['Source-grounded research', 'hook and script systems', 'launch copy and funnels'],
    output: 'A citation-backed research article, script system or newsletter edition',
    collaboration: 'Script and market joint Music and Video releases',
  },
]

export const getStudio = (id: StudioId) => STUDIOS.find((studio) => studio.id === id)!

export const AUDIO_STEMS = ['AI voice and vocals', 'Original song and score', 'Foley and mastering']

export const TEXT_SAMPLES = [
  {
    label: 'Article',
    format: 'Research article',
    note: 'Outline, sources, draft, fact-check',
    title: 'What a small brand should check before using AI video in an advert',
    excerpt:
      'Start with rights, not render quality. Before a single frame is generated, list who owns the script, the likeness, the voice and the music. Each answer belongs in the project file, next to its source.',
  },
  {
    label: 'Video script',
    format: '60-second video script',
    note: 'Hook, tension, proof, close',
    title: 'One product, one table, one light',
    excerpt:
      '0:00  Close on hands placing the product. “You don’t need a studio to show this well.”  0:06  Pull back: one lamp, one window, one prop.  0:15  The same table, three looks, three audiences.',
  },
  {
    label: 'Newsletter',
    format: 'Newsletter edition',
    note: 'One idea, one example, one action',
    title: 'The brief is the product',
    excerpt:
      'This week, rewrite one old prompt as a brief: who it is for, what they should do next and what must never appear. Run both versions. Keep the one a teammate could repeat without asking you.',
  },
]
