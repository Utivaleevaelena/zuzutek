// Header: approved SITEMAP-V2.md (DEC-077). The rest: H01 build-kit, v1 Home.
export const content = {
  header: {
    navigation: [
      { label: 'Home', href: '/' },
      { label: 'Our Work', href: '/work' },
    ],
    cta: { label: 'Discuss Your Project', href: '/free-consultation' },
  },
  // v2 eyebrow and body; the no-break spaces keep each service name on one line.
  hero: {
    eyebrow: 'WEBSITES\u00a0· BUSINESS\u00a0ANALYSIS\u00a0· AI\u00a0AUTOMATION',
    title: 'Navigate complexity. Automate with confidence.',
    body: 'We build websites, web apps and automation on a foundation of business analysis and marketing fundamentals. We find the best solution by first gaining a deep understanding of your business and the task at hand.',
    primaryCta: {
      label: 'Request a Free Consultation',
      href: '/free-consultation',
      analyticsEvent: 'primary_cta_click',
    },
    secondaryCta: {
      label: 'See AI Automation',
      href: '/ai-automation',
      analyticsEvent: 'secondary_cta_click',
    },
  },
  route: {
    labels: ['MAP WORKFLOW', 'BUILD & TEST', 'HUMAN CHECK', 'HANDOFF', 'ONE WORKFLOW RUNNING'],
    accessibleSummary:
      'A five-step route from mapping one workflow through build, human review and handoff to one workflow running.',
  },
  proofStrip: ['ONE WORKFLOW', 'CURRENT TOOLS', 'HUMAN CHECKPOINTS'],
} as const
