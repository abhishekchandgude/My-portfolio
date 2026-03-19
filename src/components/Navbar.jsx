import { useEffect, useMemo, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { site } from '../data/site'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'What I Can Do' },
  { id: 'contact', label: 'Contact' },
]

function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  const linkIds = useMemo(() => links.map((l) => l.id), [])

  useEffect(() => {
    const sections = linkIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target?.id) setActive(visible.target.id)
      },
      { root: null, threshold: [0.15, 0.25, 0.35], rootMargin: '-20% 0px -65% 0px' },
    )

    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [linkIds])

  return (
    <div className="sticky top-3 z-20">
      <div className="rounded-3xl border border-slate-700/60 bg-slate-950/60 shadow-lg shadow-black/20 backdrop-blur">
        <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-5">
          <button
            type="button"
            onClick={() => scrollToId('home')}
            className="text-left"
            aria-label="Go to Home"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-primary-300">
              Portfolio
            </p>
            <p className="text-sm font-semibold text-slate-50">Abhishek</p>
          </button>

          <nav className="hidden items-center gap-1 md:flex">
            {links.map((l) => {
              const isActive = active === l.id
              return (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => scrollToId(l.id)}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300 ${
                    isActive
                      ? 'bg-primary-500 text-slate-950'
                      : 'text-slate-300 hover:text-primary-200'
                  }`}
                >
                  {l.label}
                </button>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-2 lg:flex">
              {site.socials
                .filter((s) => s.href && s.href !== '#')
                .map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel={s.href.startsWith('http') ? 'noreferrer' : undefined}
                    aria-label={s.label}
                    title={s.label}
                    className="inline-flex items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/60 p-2 text-slate-200 transition hover:border-primary-400/70 hover:text-primary-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300"
                  >
                    <s.Icon size={16} />
                  </a>
                ))}
            </div>

            <button
              type="button"
              className="inline-flex items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/60 p-2 text-slate-200 transition hover:border-primary-400/70 md:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {open ? (
          <div className="border-t border-slate-800/70 p-3 md:hidden">
            <div className="grid grid-cols-2 gap-2">
              {links.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => {
                    setOpen(false)
                    scrollToId(l.id)
                  }}
                  className="rounded-2xl border border-slate-800/80 bg-slate-900/50 px-3 py-2 text-left text-xs font-semibold text-slate-200 transition hover:border-primary-400/70"
                >
                  {l.label}
                </button>
              ))}
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {site.socials
                .filter((s) => s.href && s.href !== '#')
                .map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel={s.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-800/80 bg-slate-900/50 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-primary-400/70"
                  >
                    <s.Icon size={14} />
                    {s.label}
                  </a>
                ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  )
}

