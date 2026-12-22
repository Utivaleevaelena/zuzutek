import type { ComponentType } from 'react'
import { AccountingCaseStudy } from '../pages/AccountingCaseStudy.tsx'
import { BudrysowkaCaseStudy } from '../pages/BudrysowkaCaseStudy.tsx'
import { JmsCaseStudy } from '../pages/JmsCaseStudy.tsx'
import { UniversumCaseStudy } from '../pages/UniversumCaseStudy.tsx'
import records from './cases.json'

/** Built case pages by slug. */
const pages: Record<string, ComponentType> = {
  'strasbourg-conference': JmsCaseStudy,
  universum: UniversumCaseStudy,
  'accounting-firm': AccountingCaseStudy,
  budrysowka: BudrysowkaCaseStudy,
}

/**
 * The one list behind Selected Work, Our Work, the /work/<slug> routes and the static Pages entries.
 * To publish a case: add its record to cases.json and its page above. A record without a page stays hidden.
 * A `draft` record shows only on the local dev server, never in a build (see also scripts/prepare-pages.mjs).
 */
export const cases = records
  .filter((record) => record.slug in pages && (import.meta.env.DEV || !record.draft))
  .map((record) => ({ ...record, href: `/work/${record.slug}`, Page: pages[record.slug] }))

export type WorkCase = (typeof cases)[number]
