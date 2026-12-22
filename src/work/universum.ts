import cases from './cases.json'

const ASSETS = '/assets/work/universum'

/**
 * /work/universum copy. Screens: CAPTURE-REPORT.md. Project story: the owner's message, 2026-12-22.
 * Statements about the service are the client's and are attributed to Universum.
 */
export const universum = {
  /** Title and description, shared with the static page metadata. */
  meta: cases.find(({ slug }) => slug === 'universum')!.meta,
  back: { label: 'Back to Our Work', href: '/work' },
  hero: {
    eyebrow: 'International Logistics · Website',
    title: 'Universum',
    subtitle: 'Complex cargo, explained as one route.',
    lead: 'A bilingual mini-site and QR code, created in three days for an international trade show.',
    cta: 'Explore the case',
    cover: {
      src: `${ASSETS}/home-desktop.webp`,
      width: 2580,
      height: 1454,
      alt: 'Universum home page: a container ship, a truck, and an airplane joined by one blue route line, next to the headline One coordinated route for complex cargo',
    },
    facts: [
      { term: 'Industry', value: 'International logistics' },
      { term: 'Build time', value: 'Three days' },
      { term: 'Project', value: 'Trade show mini-site with a QR code' },
    ],
  },
  challenge: {
    eyebrow: 'The Challenge',
    headline: 'One trade show. A complex service to explain.',
    body: 'A logistics company was heading to an international trade show. It needed a mini-site that would help collect inquiries for complex, non-standard shipments.',
    journeyLabel: 'Visitor journey',
    journey: ['Recognize the situation', 'See how a route is built', 'Review what is coordinated', 'Open the shipment form'],
  },
  approach: {
    eyebrow: 'The Solution',
    headline: 'We started with the market, then built the site.',
    body: 'We analyzed the task and reviewed the websites of competing logistics companies. From their offers and our client’s own capabilities and strengths, we defined a clear offer for Universum. Then we created the site and a QR code leading to it, all in three days.',
    steps: ['Analyze the task', 'Review competitors', 'Define the client’s offer', 'Build the site and QR code'],
  },
  solution: {
    eyebrow: 'The Design',
    headline: 'One route line, from the first screen to the form.',
    body: 'A blue line with yellow points runs through the page and connects its sections. In the section shown here, it leads from the task context to an agreed next step. Universum describes this as “route logic and an agreed next step — not an instant quote.”',
    capture: {
      src: `${ASSETS}/route-steps.webp`,
      width: 1274,
      height: 727,
      alt: 'Section titled From context to a working route, with steps along a blue line: task context, constraints and timing, route logic, modes, parties and formalities, and agreed next step',
      caption: 'How a route takes shape, step by step',
    },
  },
  screens: {
    eyebrow: 'Key Screens',
    headline: 'Each section answers one question.',
    captures: [
      {
        src: `${ASSETS}/cargo-situations.webp`,
        width: 1274,
        height: 727,
        alt: 'Section titled When standard transport is not enough, with labels for unusual dimensions, high-value cargo, complex routes, several parties, and permits or customs',
        caption: 'Is this for my shipment?',
      },
      {
        src: `${ASSETS}/coordination-scope.webp`,
        width: 1274,
        height: 727,
        alt: 'Section titled What Universum coordinates, with columns for route logic, suitable transport modes, carrier and party coordination, and permits and customs support',
        caption: 'What does Universum coordinate?',
      },
      {
        src: `${ASSETS}/home-polish.webp`,
        width: 1226,
        height: 690,
        alt: 'Polish version of the Universum home page with the same ship, truck, and airplane',
        caption: 'The same first screen in Polish',
      },
    ],
  },
  form: {
    eyebrow: 'Shipment Form',
    headline: 'Start with what you know.',
    body: 'A name, a work email, and a privacy acknowledgment are required. Company, phone, shipment description, and timing are optional.',
    quote: 'Your personal manager reviews every enquiry · Response within one business day',
    quoteSource: 'Universum, on its website',
    captures: [
      {
        src: `${ASSETS}/shipment-form-empty.webp`,
        width: 1274,
        height: 727,
        alt: 'Empty shipment form with contact fields and an optional shipment description',
        caption: 'Empty form',
      },
      {
        src: `${ASSETS}/shipment-form.webp`,
        width: 1290,
        height: 727,
        alt: 'The same form with a sample name, email, and cargo description entered',
        caption: 'The same form with sample data',
      },
    ],
  },
  mobile: {
    eyebrow: 'Mobile Version',
    headline: 'The same route on a narrow screen.',
    body: 'The layout rearranges into one column. The main button stays on the first screen, and the form lists what is required before the first field.',
    capture: {
      src: `${ASSETS}/mobile-form.webp`,
      width: 391,
      height: 649,
      alt: 'Start of the shipment form in a narrow window with the required details listed above the fields',
      caption: 'Start of the shipment form',
    },
    devices: [
      {
        id: 'desktop',
        label: 'Desktop',
        src: `${ASSETS}/home-desktop.webp`,
        width: 2580,
        height: 1454,
        alt: 'First screen of the Universum website on a monitor',
      },
      {
        id: 'mobile',
        label: 'Mobile',
        src: `${ASSETS}/mobile-home.webp`,
        width: 814,
        height: 1298,
        alt: 'First screen of the Universum website on a phone, with the headline, a full-width button, and the start of the route line',
      },
    ],
    link: { label: 'Open Universum website (new tab)', href: cases.find(({ slug }) => slug === 'universum')!.siteUrl },
  },
  event: {
    eyebrow: 'At the Event and After',
    headline: 'One place for information and inquiries.',
    body: 'During the event and afterward, the site served as the client’s platform for collecting information and shipment inquiries.',
  },
  closing: {
    headline: 'Preparing for a trade show?',
    body: 'Discuss a mini-site that explains your offer and gives visitors a clear way to get in touch.',
    cta: { label: 'Discuss Your Project', href: '/free-consultation', ctaId: 'universum_case_discuss_project' },
  },
}
