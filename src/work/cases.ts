import type { ComponentType } from 'react'
import { JmsCaseStudy } from '../pages/JmsCaseStudy.tsx'
import records from './cases.json'

/** Built case pages by slug. */
const pages: Record<string, ComponentType> = {
  'strasbourg-conference': JmsCaseStudy,
}

/**
 * The one list behind Selected Work, Our Work, the /work/<slug> routes and the static Pages entries.
 * To publish a case: add its record to cases.json and its page above. A record without a page stays hidden.
 */
export const cases = records
  .filter((record) => record.slug in pages)
  .map((record) => ({ ...record, href: `/work/${record.slug}`, Page: pages[record.slug] }))

export type WorkCase = (typeof cases)[number]
