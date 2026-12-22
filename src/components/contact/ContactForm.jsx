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

function buildCaptcha() {
  const left = Math.floor(Math.random() * 8) + 2
  const right = Math.floor(Math.random() * 8) + 2
  return { left, right, answer: left + right }
}

const inputClass =
  'mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition focus:border-cyan-400/60 focus:bg-white/[0.05] focus:outline-none focus:ring-4 focus:ring-cyan-400/10'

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

  async function onSubmit(e) {
    e.preventDefault()
    setError('')

    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const message = String(data.get('message') || '').trim()
    const captchaInput = Number(String(data.get('captcha') || '').trim())

    if (!name || !email || !message) {
      setStatus('error')
      setError('Please fill in your name, email and message.')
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
          className="mt-6 text-sm font-semibold text-cyan-300 hover:text-cyan-200"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="cf-name" label="Name">
          <input id="cf-name" name="name" autoComplete="name" required placeholder="Jane Doe" className={inputClass} />
        </Field>
        <Field id="cf-email" label="Email">
          <input
            id="cf-email"
            name="email"
            type="email"
            autoComplete="email"
            required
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
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === 'sending' ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
    </form>
  )
}
