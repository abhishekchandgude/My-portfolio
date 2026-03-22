import { useEffect, useState } from 'react'
import { motion as Motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Download, ExternalLink, Github, Linkedin, Mail, Phone } from 'lucide-react'
import Navbar from './components/Navbar'
import Section from './components/Section'
import { site } from './data/site'
import ContactForm from './components/contact/ContactForm'

function Pill({ children }) {
  return (
    <span className="rounded-full bg-slate-900/70 px-3 py-1 text-[11px] font-semibold text-slate-100 ring-1 ring-slate-700/80">
      {children}
    </span>
  )
}

function Card({ children, className = '' }) {
  return (
    <div
      className={`rounded-2xl border border-slate-700/70 bg-slate-950/60 p-5 shadow-sm shadow-black/10 backdrop-blur ${className}`}
    >
      {children}
    </div>
  )
}

function iconForSocial(label) {
  switch (label) {
    case 'Email':
      return Mail
    case 'LinkedIn':
      return Linkedin
    case 'GitHub':
      return Github
    default:
      return ExternalLink
  }
}

function logoForTech(tech) {
  const t = tech.toLowerCase()
  if (t.includes('html')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg'
  if (t.includes('css')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg'
  if (t.includes('javascript')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg'
  if (t.includes('react')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg'
  if (t.includes('next')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg'
  if (t.includes('tailwind')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg'
  if (t.includes('bootstrap')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg'
  if (t.includes('node')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg'
  if (t.includes('java')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg'
  if (t.includes('spring')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg'
  if (t.includes('mysql')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg'
  if (t.includes('github')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg'
  if (t.includes('aws')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg'
  if (t.includes('chatgpt')) return 'https://chatgpt.com/favicon.ico'
  if (t.includes('copilot')) return 'https://cdn.simpleicons.org/githubcopilot'
  if (t.includes('gemini')) return 'https://cdn.simpleicons.org/googlegemini'
  // if (t.includes('perplexity')) return 'https://cdn.simpleicons.org/perplexity'
  if (t.includes('claude')) return 'https://cdn.simpleicons.org/anthropic'
  if (t.includes('cursor')) return 'https://www.cursor.com/favicon.ico'
  if (t.includes('antigravity')) return 'https://www.google.com/favicon.ico'
  return null
}

function aiIconForTech(tech) {
  const sameIcon = logoForTech(tech)
  if (sameIcon) return null
  return null
}

function detailsForService(title) {
  const t = title.toLowerCase()

  if (t.includes('responsive ui')) {
    return [
      'Mobile-first layout with consistent spacing across breakpoints.',
      'Reusable UI components for fast feature delivery.',
      'Accessibility-friendly structure for better usability.',
    ]
  }

  if (t.includes('api integration')) {
    return [
      'Structured API service layer with clean request handling.',
      'Loading, empty, and error states for reliable user experience.',
      'Secure token usage and validation-focused integration flow.',
    ]
  }

  if (t.includes('design to code')) {
    return [
      'Accurate Figma-to-React implementation with clean alignment.',
      'Consistent typography, spacing, and visual hierarchy.',
      'Componentized approach to keep UI easy to scale.',
    ]
  }

  if (t.includes('performance optimization')) {
    return [
      'Reduced unnecessary re-renders through better state handling.',
      'Optimized assets and rendering path for faster page load.',
      'Improved interaction smoothness and perceived responsiveness.',
    ]
  }

  return [
    'Clear execution flow with maintainable code structure.',
    'Good quality checks and issue handling before release.',
    'Better UX through performance and clarity improvements.',
  ]
}

export default function App() {
  const PAGE_STORAGE_KEY = 'portfolio.currentPage'
  const SERVICE_STORAGE_KEY = 'portfolio.selectedServiceTitle'
  const allowedPages = new Set([
    'home',
    'about',
    'skills',
    'education',
    'experience',
    'projects',
    'services',
    'service-detail',
    'contact',
  ])
  const [resumeAvailable, setResumeAvailable] = useState(null) // null | true | false
  const [currentPage, setCurrentPage] = useState(() => {
    const savedPage = localStorage.getItem(PAGE_STORAGE_KEY)
    return savedPage && allowedPages.has(savedPage) ? savedPage : 'home'
  })
  const [selectedService, setSelectedService] = useState(null)
  const knownTech = [...new Set(site.skills.groups.flatMap((group) => group.items))]
  const knownTechWithIcons = knownTech.filter((tech) => Boolean(logoForTech(tech) || aiIconForTech(tech)))
  const marqueeTech = [...knownTechWithIcons, ...knownTechWithIcons, ...knownTechWithIcons]

  useEffect(() => {
    let alive = true

    async function checkResume() {
      const url = site.resumeUrl
      if (!url) {
        if (alive) setResumeAvailable(false)
        return
      }

      try {
        // HEAD is enough to check existence; if it's blocked by hosting,
        // we gracefully fallback to "not available".
        const res = await fetch(url, { method: 'HEAD' })
        if (!alive) return
        setResumeAvailable(res.ok)
      } catch {
        if (!alive) return
        setResumeAvailable(false)
      }
    }

    checkResume()
    return () => {
      alive = false
    }
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [currentPage])

  useEffect(() => {
    localStorage.setItem(PAGE_STORAGE_KEY, currentPage)
  }, [currentPage])

  useEffect(() => {
    if (currentPage !== 'service-detail') return
    if (selectedService) return

    const savedServiceTitle = localStorage.getItem(SERVICE_STORAGE_KEY)
    if (!savedServiceTitle) {
      setCurrentPage('services')
      return
    }

    const restoredService = site.whatICanDo.find((service) => service.title === savedServiceTitle)
    if (restoredService) {
      setSelectedService(restoredService)
    } else {
      setCurrentPage('services')
    }
  }, [currentPage, selectedService])

  return (
    <div className="min-h-screen text-slate-100">
      {/* background halo */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-x-0 top-[-10rem] -z-10 transform-gpu overflow-hidden blur-3xl">
          <div className="relative left-1/2 aspect-[1108/632] w-[72rem] -translate-x-1/2 bg-gradient-to-tr from-cyan-500 via-sky-500 to-orange-500 opacity-25" />
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <Navbar
          activePage={currentPage === 'service-detail' ? 'services' : currentPage}
          onPageChange={setCurrentPage}
        />

        {/* HERO */}
        {currentPage === 'home' ? (
          <section id="home" className="scroll-mt-28 pb-10 pt-8 sm:pb-14">
          <div className="grid gap-8 md:grid-cols-[minmax(0,2fr),minmax(0,1.1fr)] md:items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/40 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-100 shadow-sm backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Available for Frontend / Full Stack roles
              </div>

              <Motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
                className="text-balance text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl"
              >
                {site.name}
              </Motion.h1>

              <p className="text-balance text-lg font-semibold text-slate-200">
                {site.role}
              </p>
              <p className="max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-[0.95rem]">
                {site.summary}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                {resumeAvailable === true ? (
                  <a
                    href={site.resumeUrl}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200"
                  >
                    <Download size={18} />
                    Download Resume
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Download size={18} />
                    Download Resume
                  </button>
                )}
                <a
                  href={`mailto:${site.email}?subject=Interview%20Opportunity`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-700/80 bg-slate-950/30 px-5 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-cyan-400/70 hover:text-cyan-100"
                >
                  <ArrowRight size={18} />
                  Contact Me
                </a>
              </div>

              <div className="flex flex-wrap gap-2">
                <Pill>{site.location}</Pill>
                <Pill>React</Pill>
                <Pill>Next.js</Pill>
                <Pill>Tailwind</Pill>
                <Pill>REST APIs</Pill>
              </div>
            </div>

            <div className="space-y-4">
              <Card>
                <p className="text-xs font-semibold uppercase tracking-[0.26em] text-slate-400">
                  Quick Contact
                </p>
                <div className="mt-4 grid gap-2">
                  <a
                    href={`tel:${site.phone.replaceAll(' ', '')}`}
                    className="flex items-center gap-2 rounded-xl border border-slate-800/80 bg-slate-900/50 px-3 py-2 text-sm text-slate-100 transition hover:border-cyan-400/70"
                  >
                    <Phone size={16} className="text-cyan-200" />
                    <span>{site.phone}</span>
                  </a>
                  <a
                    href={`mailto:${site.email}`}
                    className="flex items-center gap-2 rounded-xl border border-slate-800/80 bg-slate-900/50 px-3 py-2 text-sm text-slate-100 transition hover:border-cyan-400/70"
                  >
                    <Mail size={16} className="text-cyan-200" />
                    <span className="truncate">{site.email}</span>
                  </a>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {site.socials
                    .filter((s) => s.label !== 'Website' && s.href && s.href !== '#')
                    .map((s) => {
                      const Icon = iconForSocial(s.label)
                      return (
                        <a
                          key={s.label}
                          href={s.href}
                          target={s.href.startsWith('http') ? '_blank' : undefined}
                          rel={s.href.startsWith('http') ? 'noreferrer' : undefined}
                          className="inline-flex items-center gap-2 rounded-full border border-slate-800/80 bg-slate-900/50 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/70 hover:text-cyan-100"
                        >
                          <Icon size={14} />
                          {s.label}
                        </a>
                      )
                    })}
                </div>
              </Card>

              <Card className="border-cyan-500/30 bg-cyan-500/5">
                <p className="text-xs font-semibold uppercase tracking-[0.26em] text-cyan-200">
                  Tagline
                </p>
                <p className="mt-2 text-sm font-semibold text-slate-50">
                  {site.tagline}
                </p>
                <p className="mt-2 text-xs text-slate-300">
                  Clean UI + performance + secure integration mindset.
                </p>
              </Card>
            </div>
          </div>
          </section>
        ) : null}

        {/* ABOUT */}
        {currentPage === 'about' ? (
          <Section id="about" eyebrow="About me" title="Professional introduction">
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <p className="text-sm leading-relaxed text-slate-300">{site.summary}</p>
              </Card>
              <Card>
                <p className="text-xs font-semibold uppercase tracking-[0.26em] text-slate-400">
                  Career objective
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{site.objective}</p>
              </Card>
            </div>
          </Section>
        ) : null}

        {/* SKILLS */}
        {currentPage === 'skills' ? (
          <Section id="skills" eyebrow="Skills" title="Tech I use to ship">
          <div className="grid gap-4 md:grid-cols-2">
            {site.skills.groups.map((g) => (
              <Card key={g.title}>
                <div className="flex items-center gap-2">
                  <g.Icon size={18} className="text-cyan-200" />
                  <p className="text-sm font-semibold text-slate-50">{g.title}</p>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((it) => (
                    <Pill key={it}>{it}</Pill>
                  ))}
                </div>
              </Card>
            ))}
          </div>
          </Section>
        ) : null}

        {/* EDUCATION */}
        {currentPage === 'education' ? (
          <Section id="education" eyebrow="Education" title="Academic background">
            <div className="grid gap-4">
              {site.education.map((edu) => (
                <Card key={`${edu.degree}-${edu.institute}`}>
                  <p className="text-sm font-semibold text-slate-50">{edu.degree}</p>
                  <p className="mt-1 text-sm text-slate-300">{edu.institute}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {/* <Pill>{`${edu.scoreLabel}: ${edu.scoreValue}`}</Pill> */}
                    <Pill>{edu.completed}</Pill>
                  </div>
                </Card>
              ))}
            </div>
          </Section>
        ) : null}

        {/* EXPERIENCE */}
        {currentPage === 'experience' ? (
          <Section id="experience" eyebrow="Experience" title="Where I’ve worked">
          <div className="relative grid gap-4">
            <div className="absolute left-4 top-0 h-full w-px bg-slate-800/80 md:left-6" />
            {site.experience.map((e) => (
              <Card key={`${e.title}-${e.period}`} className="relative pl-10 md:pl-12">
                <div className="absolute left-[13px] top-6 h-3 w-3 rounded-full bg-cyan-400 shadow shadow-cyan-500/30 md:left-[21px]" />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-slate-50">{e.title}</p>
                    <p className="text-xs text-slate-400">{e.company}</p>
                  </div>
                  <p className="text-xs text-slate-400">{e.period}</p>
                </div>
                <ul className="mt-4 space-y-2 text-sm text-slate-300">
                  {e.bullets.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span className="mt-[9px] h-1.5 w-1.5 rounded-full bg-cyan-300" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
          </Section>
        ) : null}

        {/* PROJECTS */}
        {currentPage === 'projects' ? (
          <Section id="projects" eyebrow="Projects" title="Work that shows my skills">
          <div className="grid gap-4 md:grid-cols-2">
            {site.projects.map((p) => (
              <Card key={p.title} className="group">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-50">{p.title}</p>
                    <p className="mt-2 text-sm text-slate-300">{p.description}</p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <Pill key={s}>{s}</Pill>
                  ))}
                </div>
                <ul className="mt-4 space-y-2 text-sm text-slate-300">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex gap-2">
                      <span className="mt-[9px] h-1.5 w-1.5 rounded-full bg-orange-300" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.github ? (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/50 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/70"
                    >
                      <Github size={14} />
                      GitHub
                    </a>
                  ) : null}
                  {p.live ? (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/50 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/70"
                    >
                      <ExternalLink size={14} />
                      Live Demo
                    </a>
                  ) : null}
                </div>
              </Card>
            ))}
          </div>
          </Section>
        ) : null}

        {/* WHAT I CAN DO */}
        {currentPage === 'services' ? (
          <Section id="services" eyebrow="What I can do" title="How I Build & Deliver Solutions">
          <div className="grid gap-4 md:grid-cols-2">
            {site.whatICanDo.map((w) => (
              <Card key={w.title} className="p-0">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedService(w)
                    localStorage.setItem(SERVICE_STORAGE_KEY, w.title)
                    setCurrentPage('service-detail')
                  }}
                  className="w-full rounded-2xl p-5 text-left transition hover:bg-slate-900/45"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold text-slate-50">{w.title}</p>
                    <span className="text-xs font-semibold text-cyan-200">More info</span>
                  </div>
                  <p className="mt-2 text-sm text-slate-300">{w.detail}</p>
                </button>
              </Card>
            ))}
          </div>
          </Section>
        ) : null}

        {/* SERVICE DETAIL PAGE */}
        {currentPage === 'service-detail' && selectedService ? (
          <Section id="service-detail" eyebrow="Service details" title={selectedService.title} className="mt-2">
            <div className="mb-4">
              <button
                type="button"
                onClick={() => {
                  setCurrentPage('services')
                  localStorage.removeItem(SERVICE_STORAGE_KEY)
                }}
                className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/50 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/70"
              >
                <ArrowLeft size={14} />
              </button>
            </div>
            <Card>
              {selectedService.imageUrl ? (
                <img
                  src={selectedService.imageUrl}
                  alt={`${selectedService.title} visual`}
                  className="h-56 w-full rounded-xl object-cover"
                />
              ) : null}
              <p className="mt-4 text-sm text-slate-300">{selectedService.detail}</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-300">
                {detailsForService(selectedService.title).map((point) => (
                  <li key={point} className="flex gap-2">
                    <span className="mt-[9px] h-1.5 w-1.5 rounded-full bg-cyan-300" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setCurrentPage('services')
                    localStorage.removeItem(SERVICE_STORAGE_KEY)
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/50 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/70"
                >
                  <ArrowLeft size={14} />
                </button>
                {selectedService.infoUrl ? (
                  <a
                    href={selectedService.infoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-cyan-400/60 bg-cyan-500/10 px-4 py-2 text-xs font-semibold text-cyan-100 transition hover:bg-cyan-500/20"
                  >
                    <ExternalLink size={14} />
                    See another info
                  </a>
                ) : null}
              </div>
            </Card>
          </Section>
        ) : null}

        {/* CONTACT */}
        {currentPage === 'contact' ? (
          <Section id="contact" eyebrow="Contact" title="Let’s talk">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <p className="text-sm font-semibold text-slate-50">Get in touch</p>
              {/* <p className="mt-2 text-sm text-slate-300">
                The form uses EmailJS. Add your keys in `.env` (see README).
              </p> */}
              <div className="mt-4 flex flex-wrap gap-2">
                {site.socials
                  .filter((s) => s.href && s.href !== '#')
                  .map((s) => {
                    const Icon = iconForSocial(s.label)
                    return (
                      <a
                        key={s.label}
                        href={s.href}
                        target={s.href.startsWith('http') ? '_blank' : undefined}
                        rel={s.href.startsWith('http') ? 'noreferrer' : undefined}
                        className="inline-flex items-center gap-2 rounded-full border border-slate-800/80 bg-slate-900/50 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/70"
                      >
                        <Icon size={14} />
                        {s.label}
                      </a>
                    )
                  })}
              </div>
            </Card>
            <Card>
              <ContactForm toEmail={site.email} />
            </Card>
          </div>
          </Section>
        ) : null}

        <footer className="border-t border-slate-800/80 py-8 text-xs text-slate-500">
          <div className="mx-auto mb-6 w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-950/50 py-3">
            <div className="tech-marquee">
              {[0, 1].map((trackIndex) => (
                <div
                  key={trackIndex}
                  className="tech-marquee__track"
                  aria-hidden={trackIndex === 1 ? 'true' : undefined}
                >
                  {marqueeTech.map((tech, iconIndex) => {
                    const logo = logoForTech(tech)
                    const AiIcon = aiIconForTech(tech)
                    return (
                      <span
                        key={`${trackIndex}-${tech}-${iconIndex}`}
                        title={tech}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm sm:h-10 sm:w-10"
                      >
                        {AiIcon ? (
                          <AiIcon className="h-5 w-5 text-slate-800" aria-label={tech} />
                        ) : (
                          <img
                            src={logo}
                            alt={tech}
                            className="h-5 w-5 object-contain"
                            onError={(event) => {
                              event.currentTarget.onerror = null
                              event.currentTarget.src = '/favicon.svg'
                            }}
                          />
                        )}
                      </span>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
            {/* <p>Built with React + Vite + Tailwind + Framer Motion.</p> */}
          </div>
        </footer>
      </div>
    </div>
  )
}
