import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AlertTriangle, Loader2, Mail, MessageCircle } from 'lucide-react'
import Button from './Button'
import CheckDraw from './CheckDraw'
import { hasEmail, hasWhatsApp, siteConfig, whatsappHref } from '../config/siteConfig'
import { courses } from '../data/courses'

const FIELDS = ['fullName', 'email', 'phone', 'course', 'transmission', 'day', 'time', 'experience', 'postcode', 'message'] as const
type Field = (typeof FIELDS)[number]
type Values = Record<Field, string> & { consent: boolean; company: string }
type Status = 'idle' | 'loading' | 'success' | 'error' | 'unconfigured'

const days = ['Any day', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'Weekdays', 'Weekends']
const times = ['Any time', 'Morning', 'Afternoon', 'Evening']
const levels = ['Complete beginner', 'Some lessons or private practice', 'Experienced / test-ready', 'Returning after a break']
const POSTCODE = /^[A-Za-z]{1,2}\d[A-Za-z\d]?\s*\d?[A-Za-z]{0,2}$/

const empty: Values = { fullName: '', email: '', phone: '', course: '', transmission: '', day: '', time: '', experience: '', postcode: '', message: '', consent: false, company: '' }

const QUICK_DEFAULTS = { phone: 'Not provided', course: courses.find((c) => c.slug === 'automatic-driving-lessons-weekday')?.title ?? '', consent: true, transmission: 'Not specified', day: 'Not specified', time: 'Not specified', experience: 'Not specified' }

function validate(v: Values): Partial<Record<Field | 'consent', string>> {
  const e: Partial<Record<Field | 'consent', string>> = {}
  if (v.fullName.trim().length < 2) e.fullName = 'Please enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Please enter a valid email address.'
  if (v.phone !== 'Not provided' && v.phone.replace(/[^\d]/g, '').length < 10) e.phone = 'Please enter a valid UK phone number.'
  if (!v.course) e.course = 'Please choose a course.'
  if (!v.transmission) e.transmission = 'Please choose automatic or manual.'
  if (!v.day) e.day = 'Please choose a preferred day.'
  if (!v.time) e.time = 'Please choose a preferred time.'
  if (!v.experience) e.experience = 'Please select your experience level.'
  if (!POSTCODE.test(v.postcode.trim())) e.postcode = 'Please enter a valid UK postcode or area.'
  if (v.message.length > 1500) e.message = 'Please keep your message under 1,500 characters.'
  if (!v.consent) e.consent = 'Please confirm you agree to us contacting you.'
  return e
}

function summary(v: Values) {
  return `Lesson enquiry\nName: ${v.fullName}\nEmail: ${v.email}\nPhone: ${v.phone}\nCourse: ${v.course}\nGearbox: ${v.transmission}\nDay: ${v.day}\nTime: ${v.time}\nExperience: ${v.experience}\nPostcode/area: ${v.postcode}\nMessage: ${v.message || '-'}`
}

export default function BookingForm({ compact = false, quick = false }: { compact?: boolean; quick?: boolean }) {
  const [params] = useSearchParams()
  const [v, setV] = useState<Values>(quick ? { ...empty, ...QUICK_DEFAULTS } : empty)
  const [errors, setErrors] = useState<ReturnType<typeof validate>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [serverError, setServerError] = useState('')
  const [token, setToken] = useState('')
  const loadedAt = useRef(Date.now())
  const tsRef = useRef<HTMLDivElement>(null)
  const siteKey = siteConfig.booking.turnstileSiteKey

  useEffect(() => {
    const c = params.get('course')
    if (c) setV((p) => ({ ...p, course: courses.find((x) => x.slug === c)?.title ?? p.course }))
  }, [params])

  // Optional Cloudflare Turnstile
  useEffect(() => {
    if (!siteKey || !tsRef.current) return
    const w = window as unknown as { turnstile?: { render: (el: HTMLElement, o: object) => void } }
    const render = () => w.turnstile?.render(tsRef.current as HTMLElement, { sitekey: siteKey, callback: (t: string) => setToken(t) })
    if (w.turnstile) return render()
    const s = document.createElement('script')
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
    s.async = true
    s.onload = render
    document.head.appendChild(s)
  }, [siteKey])

  const set = <K extends keyof Values>(k: K, val: Values[K]) => {
    setV((p) => ({ ...p, [k]: val }))
    if (errors[k as Field]) setErrors((p) => ({ ...p, [k]: undefined }))
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    const errs = validate(v)
    setErrors(errs)
    if (Object.values(errs).some(Boolean)) {
      const first = Object.keys(errs)[0]
      document.getElementById(`f-${first}`)?.focus()
      return
    }
    // Spam protection: honeypot + minimum fill time (+ optional Turnstile, verified server-side)
    if (v.company) { setStatus('success'); return }
    if (Date.now() - loadedAt.current < 3000) { setServerError('Please wait a moment and press the button again.'); setStatus('error'); return }
    if (siteKey && !token) { setServerError('Please complete the spam check.'); setStatus('error'); return }
    if (!siteConfig.booking.endpoint) { setStatus('unconfigured'); return }
    setStatus('loading'); setServerError('')
    try {
      const { consent: _c, company, ...payload } = v
      void _c
      const res = await fetch(siteConfig.booking.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...payload, company, turnstileToken: token }) })
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || `Request failed (${res.status})`)
      setStatus('success'); setV(quick ? { ...empty, ...QUICK_DEFAULTS } : empty)
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Something went wrong.')
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div role="status" className="card p-8 text-center">
        <CheckDraw />
        <h3 className="mt-4 text-2xl font-bold">Thanks — your request has been sent</h3>
        <p className="mt-2 text-muted">We will get back to you to confirm availability. Your lesson is not booked until we confirm it with you.</p>
        <Button variant="outline" className="mt-6" onClick={() => setStatus('idle')}>Send another request</Button>
      </div>
    )
  }

  const Err = ({ k }: { k: Field | 'consent' }) => (errors[k] ? <p id={`e-${k}`} className="mt-1.5 text-sm font-medium text-red-600">{errors[k]}</p> : null)
  const a = (k: Field) => ({ id: `f-${k}`, 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `e-${k}` : undefined })
  const lbl = quick ? 'sr-only' : 'mb-1.5 block text-sm font-semibold text-navy'
  const req = <span className="text-red-600" aria-hidden="true"> *</span>

  return (
    <form onSubmit={onSubmit} noValidate className={quick ? '' : 'card p-5 sm:p-8'} aria-label="Lesson enquiry form">
      {!quick && <p className="mb-5 text-sm text-muted"><span className="text-red-600">*</span> Required fields</p>}
      <div className={`grid gap-5 ${compact ? '' : 'sm:grid-cols-2'}`}>
        <div><label htmlFor="f-fullName" className={lbl}>Full name{req}</label><input {...a('fullName')} placeholder={quick ? 'Your Full Name' : undefined} className="input" autoComplete="name" value={v.fullName} onChange={(e) => set('fullName', e.target.value)} /><Err k="fullName" /></div>
        <div><label htmlFor="f-email" className={lbl}>Email address{req}</label><input {...a('email')} placeholder={quick ? 'Your Email Address' : undefined} type="email" className="input" autoComplete="email" value={v.email} onChange={(e) => set('email', e.target.value)} /><Err k="email" /></div>
        {!quick && <div><label htmlFor="f-phone" className={lbl}>Phone number{req}</label><input {...a('phone')} type="tel" className="input" autoComplete="tel" value={v.phone} onChange={(e) => set('phone', e.target.value)} /><Err k="phone" /></div>}
        <div><label htmlFor="f-postcode" className={lbl}>Postcode / area{req}</label><input {...a('postcode')} placeholder={quick ? 'Your Postcode (e.g. SE23)' : undefined} className="input" autoComplete="postal-code" value={v.postcode} onChange={(e) => set('postcode', e.target.value)} /><Err k="postcode" /></div>
        <div>
          <label htmlFor="f-course" className={lbl}>Preferred course{req}</label>
          <select {...a('course')} className="input" value={v.course} onChange={(e) => set('course', e.target.value)}>
            {!quick && <><option value="">Select a course</option><option>Not sure yet</option></>}
            {courses.map((c) => <option key={c.slug} value={c.title}>{quick && c.price ? `${c.title} (${c.price} / ${c.duration.replace(' hr', 'hr')})` : c.title}</option>)}
          </select><Err k="course" />
        </div>
        {!quick && (<>
        <div>
          <label htmlFor="f-transmission" className={lbl}>Automatic or manual{req}</label>
          <select {...a('transmission')} className="input" value={v.transmission} onChange={(e) => set('transmission', e.target.value)}>
            <option value="">Select</option><option>Automatic</option><option>Manual</option><option>Not sure yet</option>
          </select><Err k="transmission" />
        </div>
        <div>
          <label htmlFor="f-day" className={lbl}>Preferred day{req}</label>
          <select {...a('day')} className="input" value={v.day} onChange={(e) => set('day', e.target.value)}><option value="">Select</option>{days.map((d) => <option key={d}>{d}</option>)}</select><Err k="day" />
        </div>
        <div>
          <label htmlFor="f-time" className={lbl}>Preferred time{req}</label>
          <select {...a('time')} className="input" value={v.time} onChange={(e) => set('time', e.target.value)}><option value="">Select</option>{times.map((d) => <option key={d}>{d}</option>)}</select><Err k="time" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="f-experience" className={lbl}>Experience level{req}</label>
          <select {...a('experience')} className="input" value={v.experience} onChange={(e) => set('experience', e.target.value)}><option value="">Select</option>{levels.map((d) => <option key={d}>{d}</option>)}</select><Err k="experience" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="f-message" className={lbl}>Additional message</label>
          <textarea {...a('message')} rows={4} className="input" value={v.message} onChange={(e) => set('message', e.target.value)} /><Err k="message" />
        </div>
        </>)}
        {/* Honeypot — hidden from people and assistive tech */}
        <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
          <label>Company<input tabIndex={-1} autoComplete="off" value={v.company} onChange={(e) => set('company', e.target.value)} /></label>
        </div>
        {quick ? <p className="text-xs text-muted">By sending, you agree to us contacting you about this enquiry — see our <Link to="/privacy-policy" className="font-semibold text-navy underline">Privacy Policy</Link>.</p> : <div className="sm:col-span-2">
          <label className="flex items-start gap-3 text-sm text-ink">
            <input id="f-consent" type="checkbox" className="mt-1 size-4 accent-neutral-900" checked={v.consent} onChange={(e) => set('consent', e.target.checked)} aria-invalid={!!errors.consent} />
            <span>I agree to HOP Driving School contacting me about this enquiry, as described in the <Link to="/privacy-policy" className="font-semibold text-navy underline">Privacy Policy</Link>.{req}</span>
          </label><Err k="consent" />
        </div>}
        {siteKey && <div className="sm:col-span-2" ref={tsRef} />}
      </div>

      {status === 'error' && (
        <div role="alert" className="mt-5 flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <AlertTriangle size={18} className="mt-0.5 shrink-0" />
          <div><strong>We couldn’t send your request.</strong> {serverError} Please try again{hasWhatsApp() ? ' or message us on WhatsApp' : ''}.</div>
        </div>
      )}
      {status === 'unconfigured' && (
        <div role="alert" className="mt-5 rounded-xl border border-line bg-brand-50 p-4 text-sm text-navy">
          <p className="flex gap-2 font-bold"><AlertTriangle size={18} className="shrink-0" /> Your request has NOT been sent.</p>
          <p className="mt-1">Online form delivery isn’t connected on this site yet. You can send the same details using one of these options instead:</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {hasEmail() && <Button size="sm" variant="dark" href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent('Lesson enquiry')}&body=${encodeURIComponent(summary(v))}`}><Mail size={16} />Email these details</Button>}
            {hasWhatsApp() && <Button size="sm" variant="dark" external href={whatsappHref(summary(v))}><MessageCircle size={16} />Send via WhatsApp</Button>}
            {!hasEmail() && !hasWhatsApp() && <span>No email or WhatsApp number has been configured yet — see README.</span>}
          </div>
        </div>
      )}

      <Button type="submit" size="lg" className={quick ? 'mt-5 w-full !rounded-full' : 'mt-6 w-full sm:w-auto'} disabled={status === 'loading'}>
        {status === 'loading' ? <><Loader2 size={18} className="animate-spin" /> Sending…</> : (quick ? 'Send Booking Enquiry' : 'Request a Lesson')}
      </Button>
    </form>
  )
}
