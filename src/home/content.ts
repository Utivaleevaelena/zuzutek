/**
 * v2 copy for Home (below H01) and Our Work. Sources: HOME-V2-PORTFOLIO/REVIEW.html, SITEMAP-V2.md.
 * Headlines are set in capitals like the other blocks of the site; some eyebrows are kept from v1.
 */
const CONTACT_PAGE = '/free-consultation'
const ICONS = '/assets/route-atlas'

export const homeContent = {
  selectedWork: { headline: 'Selected Work' },
  services: {
    headline: 'SERVICES',
    eyebrow: 'THREE SERVICES',
    href: '/#engagement',
    exampleLabel: 'Example',
    // `category` matches the category of a case record, so a finished case appears here as an example.
    items: [
      {
        id: undefined,
        category: 'Websites',
        icon: `${ICONS}/category-website-design.svg`,
        title: 'Websites & Landing Pages',
        body: 'Business sites, product catalogs, and event websites.',
      },
      {
        id: undefined,
        category: 'Web Applications',
        icon: `${ICONS}/category-crm-processes.svg`,
        title: 'Custom Web Applications',
        body: 'Tools for quoting, collecting information, or managing a specific process.',
      },
      {
        id: 'automation',
        category: 'Automation & Integrations',
        icon: `${ICONS}/category-ai-automation.svg`,
        title: 'AI & Workflow Automation',
        body: 'Assessment and implementation for repetitive work across existing systems.',
      },
    ],
  },
  process: {
    eyebrow: 'ONE ROUTE. FOUR DEPTHS.',
    headline: 'HOW WE WORK',
    cta: { label: 'Discuss Your Project', href: CONTACT_PAGE, ctaId: 'home_how_we_work' },
    // In the order of the four photo stages in guided/content.ts.
    steps: [
      { title: 'UNDERSTAND', body: 'Define the job and how we’ll check it.' },
      { title: 'DESIGN', body: 'Map the steps and confirm how they fit together.' },
      { title: 'BUILD & TEST', body: 'Build the agreed scope and test the key steps.' },
      { title: 'LAUNCH & HANDOVER', body: 'Hand over the site or workflow with the information your team needs.' },
    ],
  },
  engagement: {
    eyebrow: 'START WITH A CLEAR ROUTE',
    headline: 'ENGAGEMENT OPTIONS',
    href: CONTACT_PAGE,
    options: [
      {
        id: 'websites-web-apps',
        icon: `${ICONS}/category-website-design.svg`,
        title: 'Websites & Custom Web Applications',
        from: '',
        price: 'Custom Quote',
        body: 'Based on pages, features, content, and integrations.',
        cta: 'Discuss your project',
      },
      {
        id: 'ai-opportunity-assessment',
        icon: `${ICONS}/category-ai-consulting.svg`,
        title: 'AI Opportunity Assessment',
        from: 'Starting at',
        price: '$750',
        body: 'Review of up to two workflows and a written plan. Implementation is quoted separately.',
        cta: 'Discuss an assessment',
      },
      {
        id: 'automation-quick-start',
        icon: `${ICONS}/category-ai-automation.svg`,
        title: 'Automation Quick Start',
        from: 'Starting at',
        price: '$2,500',
        body: 'One agreed workflow, up to two existing systems, testing, and handover.',
        cta: 'Discuss a workflow',
      },
      {
        id: 'complex-solutions',
        icon: `${ICONS}/category-crm-processes.svg`,
        title: 'Complex Solutions',
        from: '',
        price: 'Custom Quote',
        body: 'Advanced applications, agents, and workflows spanning multiple systems.',
        cta: 'Discuss your project',
      },
    ],
    noteIcon: `${ICONS}/before-we-start.svg`,
    note: 'Starting prices apply to the scope listed with each option. Third-party subscriptions, AI usage, and ongoing support are billed separately unless included in your quote.',
  },
} as const

export const ourWorkContent = {
  headline: 'OUR WORK',
  lead: 'A portfolio of websites, web apps, and automation projects.',
  cardCta: 'View Case Study',
  contact: { label: 'Discuss Your Project', href: CONTACT_PAGE },
} as const
