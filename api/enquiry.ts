/**
 * Vercel serverless function: POST /api/enquiry
 * Validates a lesson enquiry and emails it via Resend (https://resend.com).
 *
 * Environment variables (server-side only — set in Vercel project settings, never in frontend code):
 *   RESEND_API_KEY, ENQUIRY_TO_EMAIL, ENQUIRY_FROM_EMAIL, TURNSTILE_SECRET_KEY (optional)
 *
 * NOT TESTED against a live mail provider until credentials are configured.
 */
interface Req { method?: string; body?: unknown }
interface Res { status: (c: number) => Res; json: (b: unknown) => void; setHeader: (k: string, v: string) => void }

const esc = (s: unknown) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string)
const need = ['fullName', 'email', 'phone', 'course', 'transmission', 'day', 'time', 'experience', 'postcode']

export default async function handler(req: Req, res: Res) {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ error: 'Method not allowed' }) }
  const b = (typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body ?? {}) as Record<string, string>

  if (b.company) return res.status(200).json({ ok: true }) // honeypot tripped: silently drop
  for (const k of need) if (!b[k] || String(b[k]).length > 200) return res.status(400).json({ error: `Missing or invalid field: ${k}` })
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(b.email)) return res.status(400).json({ error: 'Invalid email' })
  if (String(b.message ?? '').length > 1500) return res.status(400).json({ error: 'Message too long' })

  const { RESEND_API_KEY, ENQUIRY_TO_EMAIL, ENQUIRY_FROM_EMAIL, TURNSTILE_SECRET_KEY } = process.env as Record<string, string | undefined>
  if (!RESEND_API_KEY || !ENQUIRY_TO_EMAIL || !ENQUIRY_FROM_EMAIL) return res.status(503).json({ error: 'Email delivery is not configured on the server.' })

  if (TURNSTILE_SECRET_KEY) {
    const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: new URLSearchParams({ secret: TURNSTILE_SECRET_KEY, response: b.turnstileToken ?? '' }) })
    if (!((await r.json()) as { success?: boolean }).success) return res.status(400).json({ error: 'Spam check failed' })
  }

  const rows = [['Name', b.fullName], ['Email', b.email], ['Phone', b.phone], ['Course', b.course], ['Gearbox', b.transmission], ['Preferred day', b.day], ['Preferred time', b.time], ['Experience', b.experience], ['Postcode / area', b.postcode], ['Message', b.message || '-']]
  const html = `<h2>New lesson enquiry</h2><table cellpadding="6">${rows.map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${esc(v)}</td></tr>`).join('')}</table>`

  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: ENQUIRY_FROM_EMAIL, to: [ENQUIRY_TO_EMAIL], reply_to: b.email, subject: `Lesson enquiry from ${b.fullName}`, html }),
  })
  if (!r.ok) return res.status(502).json({ error: 'Could not deliver the message. Please try again.' })
  return res.status(200).json({ ok: true })
}
