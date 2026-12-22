import cases from './cases.json'

const ASSETS = '/assets/work/budrysowka'
const DESKTOP = { width: 1290, height: 737 }
const PHONE = { width: 407, height: 666 }

const home = {
  src: `${ASSETS}/home.webp`,
  ...DESKTOP,
  alt: 'Budrysówka home page: a log cabin with string lights at dusk and the headline Your escape in the heart of nature',
}
const mobilePricing = {
  src: `${ASSETS}/pricing-mobile.webp`,
  ...PHONE,
  alt: 'Pricing section on a narrow screen, with the headline Calculate the price of your stay and an autumn offer',
}

/**
 * /work/budrysowka copy. Facts: CAPTURE-REPORT.md in the owner's archive and the owner's message, 2026-12-22.
 * Images come only from that archive; the cursor is the only thing removed from them.
 */
export const budrysowka = {
  /** Title and description, shared with the static page metadata. */
  meta: cases.find(({ slug }) => slug === 'budrysowka')!.meta,
  back: { label: 'Back to Our Work', href: '/work' },
  hero: {
    eyebrow: 'Cabin Rental · Website',
    title: 'Budrysówka',
    lead: 'A bilingual one-page website for a cabin rental in Kashubia, Poland.',
    cta: 'Explore the case',
    cover: home,
  },
  about: {
    eyebrow: 'About the Project',
    headline: 'Show the cabin. Answer the price question.',
    body: 'The site is for guests looking for a cabin in Kashubia: families, couples, remote workers, and dog owners. It shows the cabin and its terms, lets guests estimate the price, and leads them to an inquiry about dates.',
    workTitle: 'What we did',
    work: 'We planned the structure and built the entire website. The client provided phone photos, and we edited them to give the cabin a professional look.',
  },
  preview: {
    eyebrow: 'Website',
    headline: 'Explore the website.',
    body: 'The home page on a computer and the pricing section on a phone.',
    site: {
      siteUrl: cases.find(({ slug }) => slug === 'budrysowka')!.siteUrl,
      // The site sends X-Frame-Options: SAMEORIGIN. Once it allows Zuzutek, set this to true for the live preview.
      embeddable: false,
      explore: 'Explore live site',
      exit: 'Exit live site',
      loading: 'Loading the live site…',
      unavailable: 'Screenshot shown. The live site is unavailable right now.',
      link: 'Open Budrysówka website (new tab)',
      devices: [
        {
          id: 'desktop',
          label: 'Desktop',
          frameTitle: 'Budrysówka website, desktop version',
          viewport: DESKTOP,
          fallback: home,
        },
        {
          id: 'mobile',
          label: 'Mobile',
          frameTitle: 'Budrysówka website, mobile version',
          viewport: PHONE,
          fallback: mobilePricing,
        },
      ],
    },
  },
  gallery: {
    eyebrow: 'Gallery',
    headline: 'A closer look at the cabin.',
    body: 'Guests can browse the gallery and open any photo full screen.',
    captures: [
      {
        src: `${ASSETS}/gallery.webp`,
        ...DESKTOP,
        alt: 'Gallery section titled Take a look inside, with photos of the living room, terrace, bathroom, and bedroom',
        caption: 'Gallery',
      },
      {
        src: `${ASSETS}/lightbox.webp`,
        ...DESKTOP,
        alt: 'Living room photo open full screen, with previous, next, and close buttons',
        caption: 'Full-screen photo',
      },
    ],
  },
  calculator: {
    eyebrow: 'Price Calculator',
    headline: 'The price updates with the stay.',
    body: 'Guests choose the number of nights and guests, and add a pet if they are bringing one. The calculator shows what makes up the total.',
    captures: [
      {
        src: `${ASSETS}/calculator-1.webp`,
        ...DESKTOP,
        alt: 'Calculator set to 2 nights and 2 guests, with a total of 2000 zł',
        caption: 'Example 1',
      },
      {
        src: `${ASSETS}/calculator-2.webp`,
        ...DESKTOP,
        alt: 'Calculator set to 3 nights, 5 guests, and a pet, with a total of 3400 zł',
        caption: 'Example 2',
      },
    ],
    caption: '2 nights, 2 guests: 2000 zł → 3 nights, 5 guests, pet: 3400 zł',
  },
  form: {
    eyebrow: 'Inquiry Form',
    headline: 'The estimate carries over to the form.',
    body: 'One click takes guests from the calculator to the inquiry form. The number of guests, the pet option, and a message with the estimate are already filled in.',
    capture: {
      src: `${ASSETS}/form.webp`,
      width: 594,
      height: 655,
      alt: 'Inquiry form with 5 guests, the pet option, and a message from the price calculator filled in; contact fields are empty',
      caption: 'Form with the estimate',
    },
  },
  mobile: {
    eyebrow: 'Mobile Version',
    headline: 'The same path on a small screen.',
    body: 'The menu opens full screen, and pricing has its own section.',
    captures: [
      { src: `${ASSETS}/menu-mobile.webp`, ...PHONE, alt: 'Full-screen mobile menu listing the site sections', caption: 'Menu' },
      { ...mobilePricing, caption: 'Pricing' },
    ],
  },
  summary: {
    headline: 'What the site does',
    items: [
      'Presents the cabin in Polish and English',
      'Opens gallery photos full screen',
      'Calculates the price of a stay',
      'Fills the inquiry form with the estimate',
      'Shows a calendar and a map',
    ],
  },
  closing: {
    headline: 'Have a place to rent out?',
    body: 'Discuss a website that shows it clearly and answers the price question.',
    cta: { label: 'Discuss Your Project', href: '/free-consultation', ctaId: 'budrysowka_case_discuss_project' },
  },
}
