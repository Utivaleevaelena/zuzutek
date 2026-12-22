import { mkdir, readFile, writeFile } from 'node:fs/promises'

const readJson = async (file) => JSON.parse(await readFile(file, 'utf8'))

// The same data files feed the application, so routes, titles and descriptions have one source.
const cases = (await readJson('src/work/cases.json')).filter(({ draft }) => !draft)
const legacy = await readJson('src/legacy.json')
const { home, work, consultation } = await readJson('src/pageMeta.json')

/** Public address of the site; link previews need absolute URLs. */
const SITE_URL = (process.env.SITE_URL ?? 'https://utivaleevaelena.github.io/zuzutek').replace(/\/+$/, '')

const template = await readFile('dist/index.html', 'utf8')
const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** `path` is the canonical address. Pages without one are kept out of search. */
function page({ title, description, image, path }) {
  const tags = [
    path === undefined
      ? '<meta name="robots" content="noindex" />'
      : `<link rel="canonical" href="${SITE_URL}${path}" />`,
  ]
  if (path !== undefined && description) {
    tags.push(
      '<meta property="og:type" content="website" />',
      '<meta property="og:site_name" content="Zuzutek" />',
      `<meta property="og:title" content="${escape(title)}" />`,
      `<meta property="og:description" content="${escape(description)}" />`,
      `<meta property="og:url" content="${SITE_URL}${path}" />`,
      `<meta property="og:image" content="${SITE_URL}${image}" />`,
      '<meta property="og:image:width" content="1200" />',
      '<meta property="og:image:height" content="630" />',
      '<meta name="twitter:card" content="summary_large_image" />',
    )
  }
  return template
    .replace(/<title>[^<]*<\/title>/, () => `<title>${escape(title)}</title>`)
    .replace(/<meta\s+name="description"[^>]*>/, () =>
      description ? `<meta name="description" content="${escape(description)}" />` : '',
    )
    .replace('</head>', () => `  ${tags.join('\n    ')}\n  </head>`)
}

async function write(route, html) {
  await mkdir(`dist/${route}`, { recursive: true })
  await writeFile(`dist/${route}/index.html`, html)
}

const homePage = page({ ...home, path: '/' })
const notFoundPage = page({ title: 'Page not found — ZuzuTek' })

await writeFile('dist/.nojekyll', '')
await writeFile('dist/index.html', homePage)
await writeFile('dist/404.html', notFoundPage)
await write('404', notFoundPage)
await write('work', page({ ...work, path: '/work/' }))
await write('free-consultation', page({ ...consultation, path: '/free-consultation/' }))
// Privacy stays out of search until its text is legally approved (owner decision P-04).
await write('privacy', page({ title: 'Privacy Policy — ZuzuTek' }))

for (const { slug, meta } of cases) await write(`work/${slug}`, page({ ...meta, path: `/work/${slug}/` }))

// v1 addresses keep a physical entry; the application opens the matching Home section.
for (const route of Object.keys(legacy.routes)) await write(route.slice(1), homePage)
