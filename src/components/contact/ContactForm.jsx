import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { CheckCircle2, Loader2, Send } from 'lucide-react'

const env = import.meta.env
const EMAILJS = {
  serviceId: env.VITE_EMAILJS_SERVICE_ID,
  templateId: env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: env.VITE_EMAILJS_PUBLIC_KEY,
}
const configured = Object.values(EMAILJS).every(Boolean)

if (!configured && env.DEV) {
  console.warn(
    '[ContactForm] EmailJS is not configured. Set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID and VITE_EMAILJS_PUBLIC_KEY in .env',
  )
}

// Simple spam protection that runs in the browser. Also, in the EmailJS dashboard:
// Account → Security → allow only your portfolio's domain, and turn on the rate limit.
const LIMITS = { name: 100, email: 254, message: 3000 }
const MIN_FILL_MS = 3000 // people need a few seconds to write a message; bots don't wait
const COOLDOWN_MS = 60_000 // at most one message a minute from this browser
const LAST_SENT_KEY = 'contact-last-sent'
const EMAIL_RE = /^[^\s@<>()]+@[^\s@<>()]+\.[^\s@<>()]{2,}$/

function lastSent() {
  try {
    return Number(localStorage.getItem(LAST_SENT_KEY)) || 0
  } catch {
    return 0
  }
}

function buildCaptcha() {
  const left = Math.floor(Math.random() * 8) + 2
  const right = Math.floor(Math.random() * 8) + 2
  return { left, right, answer: left + right }
}

const inputClass =
  'mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition focus:border-accent-400/60 focus:bg-white/[0.05] focus:outline-none focus:ring-4 focus:ring-accent-400/10'

function Field({ id, label, children }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-slate-300">
        {label}
      </label>
      {children}
    </div>
  )
}

export default function ContactForm({ toEmail }) {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [error, setError] = useState('')
  const [captcha, setCaptcha] = useState(buildCaptcha)
  const [shownAt] = useState(() => Date.now())

  async function onSubmit(e) {
    e.preventDefault()
    setError('')

    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const message = String(data.get('message') || '').trim()
    const captchaInput = Number(String(data.get('captcha') || '').trim())
    const trap = String(data.get('company_website') || '')

    // Bots fill the hidden field or submit instantly: pretend it worked and send nothing.
    if (trap || Date.now() - shownAt < MIN_FILL_MS) {
      form.reset()
      setStatus('sent')
      return
    }

    if (!name || !email || !message) {
      setStatus('error')
      setError('Please fill in your name, email and message.')
      return
    }

    if (!EMAIL_RE.test(email) || email.length > LIMITS.email) {
      setStatus('error')
      setError('Please enter a valid email address.')
      return
    }

    if (name.length > LIMITS.name || message.length > LIMITS.message) {
      setStatus('error')
      setError(`Please keep your message under ${LIMITS.message} characters.`)
      return
    }

    const wait = lastSent() + COOLDOWN_MS - Date.now()
    if (wait > 0) {
      setStatus('error')
      setError(`Thanks! Please wait ${Math.ceil(wait / 1000)} seconds before sending another message.`)
      return
    }

    if (captchaInput !== captcha.answer) {
      setStatus('error')
      setError('That answer isn’t quite right — please try the new question.')
      setCaptcha(buildCaptcha())
      return
    }

    if (!configured) {
      setStatus('error')
      setError('The contact form is temporarily unavailable.')
      return
    }

    setStatus('sending')
    try {
      await emailjs.send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        { from_name: name, reply_to: email, message, to_email: toEmail },
        { publicKey: EMAILJS.publicKey },
      )
      try {
        localStorage.setItem(LAST_SENT_KEY, String(Date.now()))
      } catch {
        /* storage blocked: the cooldown just doesn't apply */
      }
      form.reset()
      setCaptcha(buildCaptcha())
      setStatus('sent')
    } catch (err) {
      if (env.DEV) console.error('EmailJS send failed:', err)
      setStatus('error')
      setError('Something went wrong while sending your message.')
    }
  }

  if (status === 'sent') {
    return (
      <div className="flex h-full min-h-80 flex-col items-center justify-center text-center">
        <CheckCircle2 size={44} className="text-emerald-400" />
        <p className="mt-4 text-lg font-semibold text-white">Message sent — thank you!</p>
        <p className="mt-2 max-w-xs text-sm text-slate-400">I’ll get back to you as soon as possible, usually within a day.</p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-6 text-sm font-semibold text-accent-300 hover:text-accent-200"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      {/* Hidden from people and screen readers; bots tend to fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="cf-company-website">Leave this field empty</label>
        <input id="cf-company-website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="cf-name" label="Name">
          <input
            id="cf-name"
            name="name"
            autoComplete="name"
            required
            maxLength={LIMITS.name}
            placeholder="Jane Doe"
            className={inputClass}
          />
        </Field>
        <Field id="cf-email" label="Email">
          <input
            id="cf-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={LIMITS.email}
            placeholder="jane@company.com"
            className={inputClass}
          />
        </Field>
      </div>
      <Field id="cf-message" label="Message">
        <textarea
          id="cf-message"
          name="message"
          rows={5}
          required
          maxLength={LIMITS.message}
          placeholder="Tell me about the role, project or idea…"
          className={`${inputClass} resize-none`}
        />
      </Field>
      <Field id="cf-captcha" label={`Quick check: what is ${captcha.left} + ${captcha.right}?`}>
        <input
          id="cf-captcha"
          name="captcha"
          type="number"
          inputMode="numeric"
          required
          placeholder="Your answer"
          className={`${inputClass} sm:max-w-40`}
        />
      </Field>

      {status === 'error' ? (
        <p role="alert" className="rounded-lg border border-rose-400/20 bg-rose-400/[0.06] px-4 py-3 text-sm text-rose-200">
          {error}{' '}
          <a href={`mailto:${toEmail}`} className="font-semibold underline underline-offset-2">
            Email me directly
          </a>
          .
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent-400 px-5 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-accent-500/20 transition hover:bg-accent-300 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === 'sending' ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
    </form>
  )
}
