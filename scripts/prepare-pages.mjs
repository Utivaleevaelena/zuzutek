import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises'

// Case routes come from the same list as Selected Work and Our Work.
const cases = JSON.parse(await readFile('src/work/cases.json', 'utf8'))

const routes = [
  'services-pricing',
  'ai-automation',
  'how-it-works',
  'free-consultation',
  'privacy',
  'about',
  'thank-you',
  'work',
  ...cases.map(({ slug }) => `work/${slug}`),
  '404',
]

await copyFile('dist/index.html', 'dist/404.html')
await writeFile('dist/.nojekyll', '')

for (const route of routes) {
  const directory = `dist/${route}`
  await mkdir(directory, { recursive: true })
  await copyFile('dist/index.html', `${directory}/index.html`)
}
