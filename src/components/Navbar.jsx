import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion as Motion } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { site } from '../data/site'
import { scrollToSection } from '../lib/scrollToSection'

const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'services', label: 'Services' },
  { id: 'education', label: 'Education' },
]

function useActiveSection(ids) {
  const [active, setActive] = useState('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      // A section counts as active when it crosses the upper-middle of the viewport.
      { rootMargin: '-40% 0px -55% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [ids])

  return active
}

const sectionIds = ['home', ...navLinks.map((l) => l.id), 'contact']

/** Light/dark switch. public/theme.js sets the first theme before paint; this keeps it in sync. */
function ThemeToggle() {
  // No document when the page is pre-rendered at build time (scripts/prerender.mjs).
  const [theme, setTheme] = useState(() =>
    typeof document === 'undefined' ? 'dark' : document.documentElement.dataset.theme || 'dark',
  )
  const next = theme === 'dark' ? 'light' : 'dark'

  function toggle() {
    document.documentElement.dataset.theme = next
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'light' ? '#f5f6fb' : '#070812')
    try {
      localStorage.setItem('theme', next)
    } catch {
      /* storage blocked: the choice lasts for this visit */
    }
    setTheme(next)
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition hover:border-white/25 hover:text-white"
    >
      {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(sectionIds)
  // The section a mobile-menu link asked for, scrolled to once the menu has finished closing.
  // The close animation measures the menu's height, and framer-motion puts the page's scroll back
  // where it was while it measures: a scroll started during the animation would be undone.
  const pendingSection = useRef(null)

  function onMenuClosed() {
    if (!pendingSection.current) return
    scrollToSection(pendingSection.current)
    pendingSection.current = null
  }

  function onMobileLinkClick(event, id) {
    // Ctrl/Cmd/Shift-click opens a new tab or window: leave that to the browser.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    pendingSection.current = id
    setOpen(false)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const initials = site.name
    .split(' ')
    .map((n) => n[0])
    .join('')

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'border-b border-white/[0.06] bg-ink/80 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#home" className="group flex items-center gap-3" aria-label="Back to top">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-accent-300 to-accent2-500 font-mono text-sm font-bold text-slate-950">
            {initials}
          </span>
          <span className="hidden text-sm font-semibold text-white sm:block">{site.name}</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                active === l.id ? 'text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              {l.label}
              {active === l.id ? (
                <Motion.span
                  layoutId="nav-underline"
                  className="absolute inset-x-3 -bottom-px h-px bg-accent-400"
                />
              ) : null}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href="#contact"
            className="hidden rounded-lg bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-accent-200 sm:inline-flex"
          >
            Let&apos;s talk
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-200 transition hover:border-white/25 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence onExitComplete={onMenuClosed}>
        {open ? (
          <Motion.nav
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0, transition: { duration: 0.2 } }}
            className="overflow-hidden border-t border-white/[0.06] lg:hidden"
          >
            <div className="mx-auto grid max-w-6xl gap-1 px-5 py-4 sm:px-8">
              {[...navLinks, { id: 'contact', label: 'Contact' }].map((l) => (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={(e) => onMobileLinkClick(e, l.id)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    active === l.id ? 'bg-white/[0.06] text-white' : 'text-slate-300 hover:bg-white/[0.04]'
                  }`}
                >
                  {l.label}
                </a>
              ))}
            </div>
          </Motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
