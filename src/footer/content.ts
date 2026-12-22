/** Copy: 03-build-kits/G02-footer/content.json. Routes follow the approved SITEMAP-V2.md; the tagline is the v2 Home kicker. Copyright line and contact email come from the owner's legal documents (2026-10-30, Zuzutek LLC, sal@zuzutek.com), shown as text only. No phone, address, entity number or social links. Verbatim. */
export const footerContent = {
  "footer": {
    "logo": {
      "src": "/assets/h01/zuzutek-logo.png",
      "alt": "ZuzuTek",
      "width": 2172,
      "height": 724
    },
    "tagline": "Web Development & Business Automation Studio",
    "start": {
      "label": "Discuss Your Project",
      "href": "/free-consultation",
      "ctaId": "footer-discuss-project"
    },
    "routes": {
      "label": "EXPLORE",
      "ariaLabel": "Explore",
      "links": [
        { "label": "Home", "href": "/" },
        { "label": "Our Work", "href": "/work" },
        { "label": "Services", "href": "/#services" },
        { "label": "How We Work", "href": "/#how-we-work" },
        { "label": "Engagement Options", "href": "/#engagement" }
      ]
    },
    "legal": {
      "label": "LEGAL",
      "ariaLabel": "Legal",
      "links": [
        { "label": "Privacy Policy", "href": "/privacy" }
      ]
    },
    "copyright": "© 2026 Zuzutek LLC",
    "contact": "sal@zuzutek.com"
  }
} as const
