/** v2 Home and Our Work copy. Sources: HOME-V2-PORTFOLIO/REVIEW.html, SITEMAP-V2.md, V2-IMPLEMENTATION-PLAN.md. */
export const homeContent = {
  meta: {
    title: 'Zuzutek | Websites, Web Apps & Business Automation',
    description:
      'We design and build websites, custom web tools, and practical automation solutions tailored to how your business works.',
  },
  hero: {
    kicker: 'Web Development & Business Automation Studio',
    headline: 'Websites, Web Apps & Business Automation.',
    lead: 'We design and build websites, custom web tools, and practical automation solutions tailored to how your business works.',
    work: { label: 'Explore Our Work', href: '/work', ctaId: 'home_explore_work' },
    contact: { label: 'Discuss Your Project', href: '/#contact', ctaId: 'home_discuss_project' },
    image: {
      src: '/assets/work/jms-2027/jms-social.jpg',
      width: 1200,
      height: 630,
      alt: 'French-language cover for the Journées de la Main de Strasbourg 2027 website',
      caption: 'JMS Strasbourg 2027 · Event website and registration',
    },
  },
  selectedWork: { headline: 'Selected Work' },
  services: {
    headline: 'Services',
    items: [
      { id: undefined, title: 'Websites & Landing Pages', body: 'Business sites, product catalogs, and event websites.' },
      {
        id: undefined,
        title: 'Custom Web Applications',
        body: 'Tools for quoting, collecting information, or managing a specific process.',
      },
      {
        id: 'automation',
        title: 'AI & Workflow Automation',
        body: 'Assessment and implementation for repetitive work across existing systems.',
      },
    ],
  },
  process: {
    headline: 'How We Work',
    steps: [
      { title: 'Understand', body: 'Define the job and how we’ll check it.' },
      { title: 'Design', body: 'Map the steps and confirm how they fit together.' },
      { title: 'Build & Test', body: 'Build the agreed scope and test the key steps.' },
      { title: 'Launch & Handover', body: 'Hand over the site or workflow with the information your team needs.' },
    ],
  },
  engagement: {
    headline: 'Engagement Options',
    options: [
      {
        title: 'Websites & Custom Web Applications',
        rate: 'Custom Quote',
        body: 'Based on pages, features, content, and integrations.',
        cta: 'Discuss your project',
        ctaId: 'engagement_web',
      },
      {
        title: 'AI Opportunity Assessment',
        rate: 'Starting at $750',
        body: 'Review of up to two workflows and a written plan. Implementation is quoted separately.',
        cta: 'Discuss an assessment',
        ctaId: 'engagement_assessment',
      },
      {
        title: 'Automation Quick Start',
        rate: 'Starting at $2,500',
        body: 'One agreed workflow, up to two existing systems, testing, and handover.',
        cta: 'Discuss a workflow',
        ctaId: 'engagement_quick_start',
      },
      {
        title: 'Complex Solutions',
        rate: 'Custom Quote',
        body: 'Advanced applications, agents, and workflows spanning multiple systems.',
        cta: 'Discuss your project',
        ctaId: 'engagement_complex',
      },
    ],
    note: 'Third-party subscriptions, AI usage, and ongoing support are billed separately unless included in your quote.',
  },
  contact: {
    headline: 'Discuss Your Project',
    lead: 'Tell us what you want to build or which workflow you want to improve.',
    emailLabel: 'Email',
  },
} as const

export const ourWorkContent = {
  meta: {
    title: 'Our Work | Zuzutek',
    description: 'A portfolio of websites, web apps, and automation projects.',
  },
  headline: 'Our Work',
  lead: 'A portfolio of websites, web apps, and automation projects.',
  cardCta: 'View Case Study',
} as const
