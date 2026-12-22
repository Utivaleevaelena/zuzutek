import legacy from './legacy.json'
import { currentRoutePath, sitePath } from './sitePaths.ts'

const routes: Record<string, string> = legacy.routes
const homeAnchors: Record<string, string> = legacy.homeAnchors

/** v1 addresses open the matching v2 Home section (SITEMAP-V2.md, section 5). Runs once, before the first render. */
export function applyLegacyRoute() {
  const path = currentRoutePath()
  const { hash, search } = window.location
  let anchor = path === '' ? homeAnchors[hash.slice(1)] : routes[path]
  if (!anchor) return
  // Links to one service category in the old price list go to Services.
  if (path === '/services-pricing' && hash.startsWith('#category-')) anchor = 'services'
  window.history.replaceState(null, '', `${sitePath('/')}${search}#${anchor}`)
}
