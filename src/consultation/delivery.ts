/**
 * Delivery boundary for the Route Brief form. The view only knows `submitConsultation` and its typed result.
 * The form is sent by the server function api/consultation.ts; `confirmed` means Resend accepted the email.
 */
export interface ConsultationPayload {
  name: string
  workEmail: string
  companyName: string
  website: string
  slowProcess: string
  toolsInvolved: string
  betterOutcome: string
  consent: boolean
  /** Hidden field: empty for people, often filled in by bots. */
  reference: string
}

export type DeliveryResult =
  /** Resend accepted the email. The only result that may show success. */
  | { status: 'confirmed' }
  /** No delivery layer is connected (no function here, or its settings are missing). Nothing was sent. */
  | { status: 'not_configured' }
  /** The function or Resend failed or answered negatively. */
  | { status: 'error' }

/** GitHub Pages runs no server code, so its build (base /zuzutek/) calls the function on Vercel. */
const ENDPOINT =
  import.meta.env.BASE_URL === '/' ? '/api/consultation' : 'https://zuzutek.vercel.app/api/consultation'

const TIMEOUT_MS = 20_000

export async function submitConsultation(payload: ConsultationPayload): Promise<DeliveryResult> {
  try {
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
    // A local preview or a static host has no function at this address.
    if (response.status === 404) return { status: 'not_configured' }
    const { status } = (await response.json()) as { status?: string }
    if (response.ok && status === 'confirmed') return { status: 'confirmed' }
    if (status === 'not_configured') return { status: 'not_configured' }
  } catch {
    // Network failure, timeout or an answer that is not JSON: nothing is confirmed.
  }
  return { status: 'error' }
}
