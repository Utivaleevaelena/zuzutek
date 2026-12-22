/**
 * POST /api/consultation (Vercel function): sends the Route Brief form as one email through Resend.
 * Settings come only from the environment: RESEND_API_KEY, CONTACT_TO (comma-separated), CONTACT_FROM.
 * Nothing a visitor typed is ever logged.
 */
import { createHash } from 'node:crypto'

/** The GitHub Pages copy of the site has no server code and calls this function across origins. */
const PAGES_ORIGIN = 'https://utivaleevaelena.github.io'
const MAX_BODY = 60_000
const RESEND_TIMEOUT_MS = 10_000

/** Same limits as `maxLength` in src/consultation/RouteBriefForm.tsx. */
const FIELDS = [
  { key: 'name', label: 'Name', max: 200 },
  { key: 'workEmail', label: 'Work email', max: 254 },
  { key: 'companyName', label: 'Company', max: 200 },
  { key: 'website', label: 'Website', max: 500 },
  { key: 'slowProcess', label: 'What slows the team down', max: 4000 },
  { key: 'toolsInvolved', label: 'Tools involved', max: 4000 },
  { key: 'betterOutcome', label: 'Better outcome', max: 4000 },
] as const

const EMAIL = /^[^\s@,;<>"()[\]\\]+@[^\s@,;<>"()[\]\\]+\.[^\s@,;<>"()[\]\\]{2,}$/

type Status = 'confirmed' | 'not_configured' | 'invalid' | 'forbidden' | 'error'

const escapeHtml = (text: string) =>
  text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

/** Control characters out (line breaks stay): they have no place in a form answer or a mail header. */
// eslint-disable-next-line no-control-regex
const clean = (text: string) => text.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, ' ').trim()
const oneLine = (text: string) => text.replace(/\s+/g, ' ')

function corsHeaders(origin: string | null): Record<string, string> {
  return origin === PAGES_ORIGIN ? { 'Access-Control-Allow-Origin': PAGES_ORIGIN, Vary: 'Origin' } : { Vary: 'Origin' }
}

function isAllowed(request: Request, origin: string | null) {
  if (!origin) return false
  if (origin === PAGES_ORIGIN) return true
  // The site's own pages: the browser's origin is the host that serves this function.
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host')
  try {
    return new URL(origin).host === host
  } catch {
    return false
  }
}

export function OPTIONS(request: Request) {
  const origin = request.headers.get('origin')
  if (origin !== PAGES_ORIGIN) return new Response(null, { status: 403, headers: { Vary: 'Origin' } })
  return new Response(null, {
    status: 204,
    headers: {
      ...corsHeaders(origin),
      'Access-Control-Allow-Methods': 'POST',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '86400',
    },
  })
}

export async function POST(request: Request) {
  const origin = request.headers.get('origin')
  const reply = (code: number, status: Status) =>
    Response.json({ status }, { status: code, headers: { ...corsHeaders(origin), 'Cache-Control': 'no-store' } })

  if (!isAllowed(request, origin)) return reply(403, 'forbidden')
  if (!request.headers.get('content-type')?.startsWith('application/json')) return reply(415, 'invalid')
  if (Number(request.headers.get('content-length') ?? 0) > MAX_BODY) return reply(413, 'invalid')

  let body: Record<string, unknown>
  try {
    const raw = await request.text()
    if (raw.length > MAX_BODY) return reply(413, 'invalid')
    const parsed: unknown = JSON.parse(raw)
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) return reply(400, 'invalid')
    body = parsed as Record<string, unknown>
  } catch {
    return reply(400, 'invalid')
  }

  // The hidden field: people never see it. It is refused, not answered with a false success.
  if (body.reference !== undefined && body.reference !== '') return reply(400, 'invalid')
  if (body.consent !== true) return reply(400, 'invalid')

  const values: Record<string, string> = {}
  for (const { key, max } of FIELDS) {
    const value = body[key] ?? ''
    if (typeof value !== 'string' || value.length > max) return reply(400, 'invalid')
    values[key] = clean(value)
  }
  if (!EMAIL.test(values.workEmail)) return reply(400, 'invalid')

  const key = process.env.RESEND_API_KEY?.trim()
  const from = process.env.CONTACT_FROM?.trim()
  const to = (process.env.CONTACT_TO ?? '')
    .split(',')
    .map((address) => address.trim())
    .filter(Boolean)
  if (!key || !from || !to.length) return reply(503, 'not_configured')

  const answers: { label: string; value: string }[] = FIELDS.map(({ key: field, label }) => ({ label, value: values[field] || '—' }))
  answers.push({ label: 'Consent', value: 'Agreed to be contacted by email about this request' })
  const who = oneLine(values.companyName || values.name || values.workEmail).slice(0, 120)
  const email = {
    from,
    to,
    reply_to: values.workEmail,
    subject: `New project request: ${who}`,
    text: answers.map(({ label, value }) => `${label}:\n${value}`).join('\n\n'),
    html: answers
      .map(
        ({ label, value }) =>
          `<p><strong>${escapeHtml(label)}</strong><br>${escapeHtml(value).replace(/\n/g, '<br>')}</p>`,
      )
      .join('\n'),
  }
  const payload = JSON.stringify(email)

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
        'User-Agent': 'zuzutek-website',
        // A retry of the same answers after a lost response does not produce a second email.
        'Idempotency-Key': createHash('sha256').update(payload).digest('hex'),
      },
      body: payload,
      signal: AbortSignal.timeout(RESEND_TIMEOUT_MS),
    })
    const result = (await response.json().catch(() => null)) as { id?: unknown } | null
    if (response.ok && typeof result?.id === 'string' && result.id) return reply(200, 'confirmed')
    console.error(`consultation: Resend answered ${response.status}`)
  } catch {
    console.error('consultation: Resend could not be reached')
  }
  return reply(502, 'error')
}
