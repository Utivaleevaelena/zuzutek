import cases from './cases.json'

const ASSETS = '/assets/work/accounting-firm'
const DESKTOP = { width: 1935, height: 1105 }
const PHONE = { width: 814, height: 1318 }

/**
 * /work/accounting-firm copy. Story and Before & After text: the owner's message, 2026-12-22.
 * Contact details on the previous website are masked in the images.
 */
export const accounting = {
  /** Title and description, shared with the static page metadata. */
  meta: cases.find(({ slug }) => slug === 'accounting-firm')!.meta,
  back: { label: 'Back to Our Work', href: '/work' },
  hero: {
    eyebrow: 'Accounting · Website',
    title: 'Website for an Accounting Firm',
    subtitle: 'Gawin & Wojnowska',
    lead: 'From a photo shoot request to a marketing strategy and a new website.',
    cta: 'Explore the case',
    cover: {
      src: `${ASSETS}/home.webp`,
      width: 2880,
      height: 1646,
      alt: 'Gawin & Wojnowska home page in Polish: a headline about accounting and reporting for companies, a call to action, and a photo of the team',
    },
    facts: [
      { term: 'Industry', value: 'Accounting' },
      { term: 'Audience', value: 'Company boards' },
      { term: 'Project', value: 'Marketing strategy, photography, and website' },
    ],
  },
  start: {
    eyebrow: 'The Starting Point',
    headline: 'The client came for new photos.',
    body: 'Gawin & Wojnowska wanted to refresh the firm’s visuals. After looking at what the firm already had, we decided together on a broader scope: photography, a marketing strategy, and a website.',
  },
  scope: {
    title: 'What We Did',
    items: [
      'Marketing strategy',
      'Competitor analysis',
      'Review of the firm’s online presence',
      'Photography',
      'Website',
      'Selected client-handling automations',
    ],
  },
  decisions: [
    {
      id: 'pearls',
      eyebrow: 'Key Decisions · 1',
      headline: 'Services shown as pearls.',
      body: 'We wanted the firm’s distinctive services to stand out, so each one became a pearl in the carousel.',
      captures: [
        {
          src: `${ASSETS}/pearls.webp`,
          width: 1935,
          height: 968,
          alt: 'Carousel of services shown as large pearls over a photo of the team',
          caption: 'The services carousel',
        },
        {
          src: `${ASSETS}/card.webp`,
          ...DESKTOP,
          alt: 'Open card about accounting for companies on Estonian CIT, with a short description and a button to discuss the service',
          caption: 'A pearl opens a short description',
        },
      ],
    },
    {
      id: 'questions',
      eyebrow: 'Key Decisions · 2',
      headline: 'Sample conversations that invite a question.',
      body: 'Visitors can read about situations similar to their own, then ask their own question. The block is a quiet prompt for first contact.',
      captures: [
        {
          src: `${ASSETS}/questions.webp`,
          ...DESKTOP,
          alt: 'Section with a list of sample conversations and an open example about Estonian CIT, showing a client’s question and the firm’s answer',
          caption: 'A prewritten sample conversation',
        },
        {
          src: `${ASSETS}/question-field.webp`,
          ...DESKTOP,
          alt: 'Empty question field below the sample conversation, with the topic Estonian CIT already set',
          caption: 'The question field keeps the topic',
        },
      ],
    },
  ],
  comparison: {
    eyebrow: 'Before & After',
    headline: 'From a generic brochure to a clear first conversation',
    body: 'The previous website listed services but said little about who they were for. We rebuilt it around one audience, company boards, and one next step: starting a conversation.',
    beforeLabel: 'Before',
    afterLabel: 'After',
    pairs: [
      {
        title: 'A first screen that says who it is for',
        before: 'A logo, the line “Comprehensive accounting services” and a contact button.',
        after: 'A headline about accounting and reporting for companies, a short explanation and a specific call to action.',
        images: [
          { src: `${ASSETS}/old-home.webp`, ...DESKTOP, alt: 'First screen of the previous website' },
          { src: `${ASSETS}/home.webp`, width: 2880, height: 1646, alt: 'First screen of the new website' },
        ],
      },
      {
        title: 'Services people can recognize themselves in',
        before: 'Three broad cards: accounting, HR and payroll, and HR services.',
        after: 'Thirteen specializations, from Estonian CIT to management reporting. The cards open a short description and a link to the contact form.',
        images: [
          { src: `${ASSETS}/old-services.webp`, width: 1935, height: 968, alt: 'Three service cards on the previous website' },
          { src: `${ASSETS}/pearls.webp`, width: 1935, height: 968, alt: 'Services carousel on the new website' },
        ],
      },
      {
        title: 'An easier way to get in touch',
        before: 'Four fields marked as required, plus a captcha and a consent checkbox.',
        after: 'One required field: email or phone. When a visitor comes from a service card, the topic can already be selected.',
        images: [
          { src: `${ASSETS}/old-contact.webp`, ...DESKTOP, alt: 'Contact form on the previous website' },
          { src: `${ASSETS}/contact.webp`, ...DESKTOP, alt: 'Contact form on the new website with a topic already selected' },
        ],
      },
      {
        title: 'A clear path to working together',
        before: 'Oversized contact icons filled the first screen of the services page.',
        after: 'The page opens with how to start: a first conversation, then a custom quote or a paid consultation.',
        images: [
          { src: `${ASSETS}/old-offer.webp`, ...DESKTOP, alt: 'Services page of the previous website, filled with contact icons' },
          { src: `${ASSETS}/offer.webp`, ...DESKTOP, alt: 'Services page of the new website, with a diagram of how to start' },
        ],
      },
      {
        title: 'A mobile screen with a message',
        narrow: true,
        before: 'The logo took up most of the first screen.',
        after: 'The headline, explanation and call to action are visible right away.',
        images: [
          { src: `${ASSETS}/old-m-home.webp`, ...PHONE, alt: 'Previous website on a narrow screen' },
          { src: `${ASSETS}/m-home.webp`, ...PHONE, alt: 'New website on a narrow screen' },
        ],
      },
    ],
    note: 'We also replaced an empty news section with a knowledge base for company boards.',
    noteCapture: {
      src: `${ASSETS}/knowledge.webp`,
      ...DESKTOP,
      alt: 'Knowledge base for company boards with two articles, on changing accounting firms and on monthly reports',
      caption: 'Knowledge base',
    },
  },
  closing: {
    headline: 'Does your website start conversations?',
    body: 'Discuss a website built around your audience and one clear next step.',
    cta: { label: 'Discuss Your Project', href: '/free-consultation', ctaId: 'accounting_case_discuss_project' },
  },
}
