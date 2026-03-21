import { useMemo, useState } from 'react'
import emailjs from '@emailjs/browser'
import { Send } from 'lucide-react'

function getEnv(name) {
  return import.meta.env[name]
}

export default function ContactForm({ toEmail }) {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [error, setError] = useState('')

  const missingEmailJsKeys = useMemo(() => {
    const keys = [
      'VITE_EMAILJS_SERVICE_ID',
      'VITE_EMAILJS_TEMPLATE_ID',
      'VITE_EMAILJS_PUBLIC_KEY',
    ]

    return keys.filter((k) => !getEnv(k))
  }, [])

  const emailjsConfigured = useMemo(() => {
    return missingEmailJsKeys.length === 0
  }, [missingEmailJsKeys])

  async function onSubmit(e) {
    e.preventDefault()
    setError('')

    if (!toEmail) {
      setStatus('error')
      setError('Contact email is missing. Please check site configuration.')
      return
    }

    if (!emailjsConfigured) {
      setStatus('error')
      setError(
        `EmailJS is not configured. Missing: ${missingEmailJsKeys.join(', ')}. Add them in your .env file (then restart the dev server).`,
      )
      return
    }

    const form = e.currentTarget
    const formData = new FormData(form)
    const name = String(formData.get('name') || '').trim()
    const email = String(formData.get('email') || '').trim()
    const message = String(formData.get('message') || '').trim()

    if (!name || !email || !message) {
      setStatus('error')
      setError('Please fill all fields.')
      return
    }

    setStatus('sending')
    try {
      await emailjs.send(
        getEnv('VITE_EMAILJS_SERVICE_ID'),
        getEnv('VITE_EMAILJS_TEMPLATE_ID'),
        {
          from_name: name,
          reply_to: email,
          message,
          to_email: toEmail,
        },
        { publicKey: getEnv('VITE_EMAILJS_PUBLIC_KEY') },
      )
      form.reset()
      setStatus('sent')
      setTimeout(() => setStatus('idle'), 2500)
    } catch (err) {
      // EmailJS can return various shapes depending on browser/network errors.
      // Logging the raw error helps diagnose template/key issues quickly.
      console.error('EmailJS send failed:', err)
      setStatus('error')
      const errMsg =
        (typeof err === 'object' && err) ?
          String(err?.text || err?.message || '') :
          String(err || '')

      setError(
        `Failed to send message. ${errMsg ? `Details: ${errMsg}` : 'Please try again or email directly.'}`,
      )
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div>
        <label className="text-xs font-semibold text-slate-300">Name</label>
        <input
          name="name"
          placeholder="Your name"
          className="mt-1 w-full rounded-xl border border-slate-800/80 bg-slate-900/50 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-300"
        />
      </div>
      <div>
        <label className="text-xs font-semibold text-slate-300">Email</label>
        <input
          name="email"
          type="email"
          placeholder="you@email.com"
          className="mt-1 w-full rounded-xl border border-slate-800/80 bg-slate-900/50 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-300"
        />
      </div>
      <div>
        <label className="text-xs font-semibold text-slate-300">Message</label>
        <textarea
          name="message"
          rows={4}
          placeholder="Tell me about the role, project, or idea…"
          className="mt-1 w-full resize-none rounded-xl border border-slate-800/80 bg-slate-900/50 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-300"
        />
      </div>

      {status === 'error' ? (
        <p className="text-xs font-semibold text-rose-300">{error}</p>
      ) : null}
      {status === 'sent' ? (
        <p className="text-xs font-semibold text-emerald-300">
          Message sent successfully.
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Send size={16} />
        {status === 'sending' ? 'Sending…' : 'Send Message'}
      </button>

      {!emailjsConfigured ? (
        <p className="text-[11px] text-slate-500">
          Missing EmailJS keys: {missingEmailJsKeys.join(', ')}
        </p>
      ) : null}
    </form>
  )
}

