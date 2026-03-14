export type SignalBadge = {
  label: string
  value: string
}

export type Tile = {
  title: string
  metric: string
  detail: string
  width: string
}

export type Project = {
  title: string
  description: string
  tags: string[]
}

export const skills = [
  'React 19 + TypeScript',
  'Next.js · Vite',
  'Design systems',
  'API design',
  'Motion design',
  'Accessibility',
]

export const signalBadges: SignalBadge[] = [
  { label: 'React surface', value: 'Progressive hydration' },
  { label: 'Motion', value: 'Micro-interactions + flow' },
  { label: 'Ship speed', value: 'Weekly iterations' },
  { label: 'Confidence', value: 'A11y + perf audits' },
]

export const tiles: Tile[] = [
  {
    title: 'Realtime dashboard',
    metric: '98ms',
    detail: 'Live updates · websockets',
    width: '88%',
  },
  {
    title: 'Design tokens',
    metric: '12 kits',
    detail: 'Themeable + multi-brand',
    width: '72%',
  },
  {
    title: 'Motion system',
    metric: '24 patterns',
    detail: 'CSS + Framer ready',
    width: '64%',
  },
]

export const stacks = ['React 19', 'TypeScript', 'Tailwind 4', 'Framer-ready', 'A11y first']

export const projects: Project[] = [
  {
    title: 'Realtime Dashboard',
    description:
      'Streaming metrics, interactive drilldowns, and optimistic UI for faster decisions.',
    tags: ['Product analytics', 'WebSocket', 'UX strategy'],
  },
  {
    title: 'Commerce Refresh',
    description:
      'Narrative-led landing with fast imagery, price clarity, and conversion-focused UX.',
    tags: ['E‑commerce', 'Performance', 'Conversion'],
  },
  {
    title: 'Community Platform',
    description:
      'Events, member profiles, and curation tools shipped with a modular design system.',
    tags: ['Community', 'Content', 'Admin tools'],
  },
]
