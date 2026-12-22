/** Copy and routing rules: 03-build-kits/E01-404/content.json. Copy is design-approved-draft. A real HTTP 404 / server noindex is a hosting concern, not part of this task. Links follow SITEMAP-V2.md. */
export const notFoundContent = {
  "e01": {
    "title": "Page not found — ZuzuTek",
    "eyebrow": "PAGE NOT FOUND",
    "headline": "WE CAN’T FIND THAT PAGE.",
    "lead": "The link may be old or mistyped. Here is where to go next.",
    "primaryCta": {
      "label": "Back to home",
      "href": "/",
      "ctaId": "not-found-back-home"
    },
    "secondaryCta": {
      "label": "Explore Our Work",
      "href": "/work",
      "ctaId": "not-found-our-work"
    },
    "more": {
      "label": "OR GO TO",
      "ariaLabel": "Other pages",
      "links": [
        { "label": "Services", "href": "/#services" },
        { "label": "Engagement Options", "href": "/#engagement" },
        { "label": "Discuss Your Project", "href": "/free-consultation" }
      ]
    },
    "diagram": {
      "home": "HOME",
      "unknown": "?"
    }
  },
  "routing": {
    "notFound": [
      "/404",
      "*"
    ],
    "analyticsSource": "not-found"
  }
} as const
