/** Copy: 03-build-kits/H06-H08-home-closing/content.json. Labels/facts are reused from approved C01/C02; headlines and supporting copy are design-approved-draft. Verbatim, except the h08 texts outside the card and its button: v2 Home (SITEMAP-V2.md). */
export const closingContent = {
  "h06": {
    "id": "controlled-by-design",
    "eyebrow": "CONTROLLED BY DESIGN",
    "title": "YOU APPROVE. YOU STAY IN CONTROL.",
    "lead": "Every automation moves through checkpoints that you approve. Nothing is a black box.",
    "steps": [
      {
        "number": "1",
        "tag": "YOU DECIDE",
        "title": "Approve scope",
        "body": "You confirm what gets built."
      },
      {
        "number": "2",
        "tag": "YOU CHECK",
        "title": "Test together",
        "body": "You see it work before it goes live."
      },
      {
        "number": "3",
        "tag": "YOU DECIDE",
        "title": "Release",
        "body": "You decide when it goes live."
      },
      {
        "number": "4",
        "tag": "YOU CHECK",
        "title": "Review",
        "body": "You look at how it runs and choose what’s next."
      }
    ],
    "ownership": {
      "label": "Yours throughout:",
      "items": [
        "Your tools",
        "Your documents",
        "Your access"
      ]
    }
  },
  "h08": {
    "id": "contact",
    "eyebrow": "CONTACT",
    "title": "DISCUSS YOUR PROJECT.",
    "lead": "Tell us what you want to build or which workflow you want to improve.",
    "card": {
      "eyebrow": "WHAT TO BRING",
      "title": "ONE WORKFLOW, MAPPED.",
      "items": [
        {
          "number": "1",
          "title": "THE SLOW PROCESS",
          "body": "Describe the repetitive work that takes time."
        },
        {
          "number": "2",
          "title": "THE TOOLS INVOLVED",
          "body": "Share the tools, systems or files in the workflow."
        },
        {
          "number": "3",
          "title": "THE BETTER OUTCOME",
          "body": "Tell us what a better outcome would look like."
        }
      ],
      "facts": [
        "30 MINUTES",
        "FIT / NO-FIT",
        "FOLLOW-UP BY EMAIL"
      ],
      "cta": {
        "label": "Discuss Your Project",
        "href": "/free-consultation",
        "ctaId": "home-closing-discuss-project",
        "source": "home-closing"
      }
    }
  }
} as const
