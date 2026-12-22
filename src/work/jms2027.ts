import cases from './cases.json'

const ASSETS = '/assets/work/jms-2027'

/** /work/strasbourg-conference copy (CASE-JMS-2027/CONTENT-EN.md). Captures: public JMS site, 2026-12-22. */
export const jms2027 = {
  /** Title and description, shared with the static page metadata. */
  meta: cases.find(({ slug }) => slug === 'strasbourg-conference')!.meta,
  back: { label: 'Back to Our Work', href: '/work' },
  hero: {
    eyebrow: 'Medical Education · Event Website',
    headline: ['Journées de', 'la Main de', 'Strasbourg'],
    year: '2027',
    lead: 'From the scientific program to online registration.',
    cta: 'Explore the case',
    image: {
      src: `${ASSETS}/jms-hands.webp`,
      width: 1000,
      height: 1200,
      alt: 'A gloved hand and a bare hand reach toward each other over a view of Strasbourg',
    },
    backdrop: `${ASSETS}/jms-strasbourg.webp`,
    facts: [
      { term: 'Location', value: 'Strasbourg, France' },
      { term: 'Site language', value: 'French' },
      { term: 'Project', value: 'Event website and registration' },
    ],
  },
  challenge: {
    eyebrow: 'The Challenge',
    headline: 'Help attendees plan their day and find registration.',
    body: 'A professional hand surgery event needs a clear program, practical information, and an easy way to find the right registration option. The website brings these steps together in one place.',
    journeyLabel: 'Visitor journey',
    journey: ['Discover the event', 'Explore the program', 'Review participation options', 'Open registration'],
  },
  program: {
    eyebrow: 'Scientific Program',
    headline: 'An agenda with details on demand.',
    body: 'Visitors can scan session titles and times, then expand an item for more information. Two Cadlab entries outline the morning and afternoon practical sessions.',
    captures: [
      {
        src: `${ASSETS}/program-cadlab-collapsed.webp`,
        width: 1368,
        height: 472,
        alt: 'French program list with the 10h00–12h30 Cadlab session collapsed to its title and one-line summary',
        caption: 'Collapsed: time, title, and summary',
      },
      {
        src: `${ASSETS}/program-cadlab-expanded.webp`,
        width: 1368,
        height: 472,
        alt: 'The same Cadlab session expanded to show a list of four practical topics in French',
        caption: 'Expanded: the practical topics of the same session',
      },
    ],
  },
  registration: {
    eyebrow: 'Registration',
    headline: 'A dedicated route to ticketing.',
    body: 'Visitors can review participation information and open the embedded HelloAsso registration form. A direct link is available from the event site. HelloAsso provides the registration widget.',
    capture: {
      src: `${ASSETS}/registration-page.jpg`,
      width: 1700,
      height: 900,
      alt: 'French registration page with the heading Inscription and notes on lunch and dinner reservations',
      caption: 'Participation information shown above the HelloAsso form',
    },
  },
  identity: {
    eyebrow: 'Event Identity',
    headline: 'An identity rooted in Strasbourg.',
    body: 'Warm ivory, deep navy, and the two-hand motif give the event website its visual identity.',
    siteUrl: cases.find(({ slug }) => slug === 'strasbourg-conference')!.siteUrl,
    embeddable: true,
    link: 'Open JMS website (new tab)',
    explore: 'Explore live site',
    exit: 'Exit live site',
    loading: 'Loading the live site…',
    unavailable: 'Screenshot shown. The live site is unavailable right now.',
    // Each frame renders the site at this CSS viewport, then scales it down.
    devices: [
      {
        id: 'desktop',
        label: 'Desktop',
        viewport: { width: 1440, height: 900 },
        frameTitle: 'Live JMS event website, desktop version (in French)',
        fallback: {
          src: `${ASSETS}/desktop-home.jpg`,
          width: 1440,
          height: 900,
          alt: 'JMS desktop home page with the event title, date, venue, and two hands reaching toward each other',
        },
      },
      {
        id: 'mobile',
        label: 'Mobile',
        viewport: { width: 390, height: 844 },
        frameTitle: 'Live JMS event website, mobile version (in French)',
        fallback: {
          src: `${ASSETS}/mobile-home.webp`,
          width: 780,
          height: 1688,
          alt: 'JMS mobile home page with the event title, date, venue, and a registration button',
        },
      },
    ],
    caption: 'Journées de la Main de Strasbourg 2027',
    captionNote: 'French website',
  },
  mobile: {
    eyebrow: 'Mobile Experience',
    headline: 'The program and registration on a smaller screen.',
    body: 'Visitors can browse the event information and find the route to registration on their phones.',
    captures: [
      {
        src: `${ASSETS}/mobile-home.webp`,
        width: 780,
        height: 1688,
        alt: 'JMS home screen on a phone with the event title, date, venue, and a registration button',
        caption: 'Event information',
      },
      {
        src: `${ASSETS}/mobile-program.webp`,
        width: 780,
        height: 1688,
        alt: 'JMS program on a phone with session times, titles, and a registration button',
        caption: 'Scientific program',
      },
    ],
  },
  delivered: {
    headline: 'Delivered Functionality',
    items: [
      'Scientific program with expandable session details.',
      'Practical information for attendees.',
      'Dedicated ticketing page with an embedded HelloAsso form and a direct link.',
    ],
  },
  closing: {
    headline: 'Planning a professional event?',
    body: 'Discuss a website that brings together the program, event information, and registration.',
    cta: { label: 'Discuss Your Project', href: '/free-consultation', ctaId: 'jms_case_discuss_project' },
  },
} as const
