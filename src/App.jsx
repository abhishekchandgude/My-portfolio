import { motion as Motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  ArrowUp,
  Award,
  Briefcase,
  Download,
  Github,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react'
import Navbar from './components/Navbar'
import Section from './components/Section'
import ContactForm from './components/contact/ContactForm'
import { Bullet, Button, Card, SkillChip, Tag, TechLogo } from './components/ui'
import { site } from './data/site'
import { logoForTech } from './data/techIcons'

const activeSocials = site.socials.filter((s) => s.href && s.href !== '#')

function yearsSince(isoMonth) {
  const [y, m] = isoMonth.split('-').map(Number)
  const now = new Date()
  return Math.max(0, Math.floor((now.getFullYear() - y) * 12 + (now.getMonth() + 1 - m)) / 12)
}

const stats = [
  { value: `${Math.max(1, Math.floor(yearsSince(site.careerStart)))}+`, label: 'Years of experience' },
  { value: `${(site.featuredProject?.liveSites?.length ?? 0) + (site.featuredProject ? 1 : 0)}`, label: 'Live websites' },
  {
    value: `${new Set(site.skills.groups.slice(0, 4).flatMap((g) => g.items)).size}+`,
    label: 'Technologies',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] } }),
}

/* ---------------------------------- Hero ---------------------------------- */

function ProofCard() {
  const fp = site.featuredProject
  const sites = [{ name: fp.title, url: fp.url }, ...(fp.liveSites ?? []).map((s) => ({ name: s.name, url: s.url }))]
  const tools =
    fp.toolGroups.reduce((n, g) => n + g.tools.length, 0) + (fp.liveSites ?? []).reduce((n, s) => n + s.tools, 0)
  const numbers = [
    { value: String(sites.length), label: 'Live websites' },
    { value: `${Math.floor(tools / 5) * 5}+`, label: 'Free tools shipped' },
    { value: site.testsCount, label: 'Automated tests' },
  ]

  return (
    <div className="relative">
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-accent-400/40 via-transparent to-accent2-500/30 blur-sm" />
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-ink-2/95 shadow-2xl shadow-black/50">
        <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3.5">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-slate-400">Live work</p>
          <span className="inline-flex items-center gap-2 text-xs font-medium text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> In production
          </span>
        </div>

        <dl className="grid grid-cols-3 divide-x divide-white/[0.06] border-b border-white/[0.06]">
          {numbers.map((n) => (
            <div key={n.label} className="flex flex-col px-4 py-5 sm:px-5">
              <dt className="order-2 mt-1 text-[11px] leading-snug text-slate-500 sm:text-xs">{n.label}</dt>
              <dd className="text-2xl font-bold tracking-tight text-white sm:text-3xl">{n.value}</dd>
            </div>
          ))}
        </dl>

        <ul className="divide-y divide-white/[0.04] px-2 py-2">
          {sites.map((s) => (
            <li key={s.url}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 transition hover:bg-white/[0.03]"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                  <span className="truncate font-mono text-[13px] text-slate-300 group-hover:text-white">
                    {s.url.replace(/^https?:\/\//, '')}
                  </span>
                </span>
                <span className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="hidden sm:inline">{s.name}</span>
                  <ArrowUpRight size={14} className="text-slate-600 transition group-hover:text-accent-300" />
                </span>
              </a>
            </li>
          ))}
        </ul>

        <p className="border-t border-white/[0.06] px-5 py-3 text-xs text-slate-500">
          Designed, built, tested and deployed solo with TypeScript, Vite, Vitest and Playwright.
        </p>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section id="home" className="relative flex min-h-[min(100svh,58rem)] items-center pt-28 pb-16">
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10" />
      <div className="pointer-events-none absolute left-1/2 top-24 -z-10 h-[28rem] w-[56rem] -translate-x-1/2 rounded-full bg-accent-500/15 blur-[120px]" />

      <div className="grid w-full items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
        <Motion.div initial="hidden" animate="show">
          {site.available ? (
            <Motion.div
              variants={fadeUp}
              custom={0}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-1.5 text-xs font-medium text-emerald-200"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Open to Full Stack roles
            </Motion.div>
          ) : null}

          <Motion.p variants={fadeUp} custom={1} className="mt-8 font-mono text-sm text-accent-300">
            Hi, my name is
          </Motion.p>
          <Motion.h1
            variants={fadeUp}
            custom={2}
            className="mt-3 text-balance text-5xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            {site.name}
            <span className="text-accent-400">.</span>
          </Motion.h1>
          <Motion.p
            variants={fadeUp}
            custom={3}
            className="mt-4 text-balance text-2xl font-semibold tracking-tight text-slate-400 sm:text-3xl"
          >
            {site.headline}
          </Motion.p>
          <Motion.p variants={fadeUp} custom={4} className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-slate-400">
            {site.summary}
          </Motion.p>

          <Motion.div variants={fadeUp} custom={5} className="mt-9 flex flex-wrap items-center gap-3">
            <Button href="#projects">
              View my work <ArrowRight size={16} />
            </Button>
            {site.resumeUrl ? (
              <Button href={site.resumeUrl} variant="secondary" download="Abhishek-Chandgude-Resume.pdf">
                <Download size={16} /> Download Resume
              </Button>
            ) : null}
          </Motion.div>

          <Motion.div variants={fadeUp} custom={6} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-400">
            <span className="inline-flex items-center gap-2">
              <MapPin size={15} className="text-slate-500" /> {site.location}
            </span>
            {activeSocials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="inline-flex items-center gap-2 transition hover:text-white"
              >
                <Icon size={15} /> {label}
              </a>
            ))}
          </Motion.div>
        </Motion.div>

        <Motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <ProofCard />
        </Motion.div>
      </div>
    </section>
  )
}

/* ---------------------------------- About --------------------------------- */

function About() {
  const current = site.experience[0]
  const facts = [
    { Icon: Briefcase, label: 'Currently', value: `${current.title} @ ${current.company}` },
    { Icon: GraduationCap, label: 'Education', value: site.education[0].degree },
    { Icon: MapPin, label: 'Based in', value: site.location },
  ]

  return (
    <Section id="about" index="01" eyebrow="About" title="Engineering interfaces people enjoy using.">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-5 text-[17px] leading-relaxed text-slate-300">
          {site.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="text-slate-400">{site.objective}</p>

          <dl className="grid grid-cols-3 gap-4 pt-6">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col border-l border-white/10 pl-4">
                <dt className="order-2 text-xs text-slate-500 sm:text-sm">{s.label}</dt>
                <dd className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <Card className="h-fit space-y-6">
          {facts.map(({ Icon, label, value }) => (
            <div key={label} className="flex gap-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-accent-300">
                <Icon size={18} />
              </span>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">{label}</p>
                <p className="mt-1 text-sm font-medium text-slate-200">{value}</p>
              </div>
            </div>
          ))}
        </Card>
      </div>
    </Section>
  )
}

/* ------------------------------- Experience ------------------------------- */

function Experience() {
  return (
    <Section id="experience" index="02" eyebrow="Experience" title="Where I’ve worked.">
      <ol className="relative space-y-6 border-l border-white/10 pl-8 sm:pl-10">
        {site.experience.map((e, i) => (
          <li key={`${e.title}-${e.period}`} className="relative">
            <span
              className={`absolute -left-[37px] top-7 h-3 w-3 rounded-full ring-4 ring-ink sm:-left-[45px] ${
                i === 0 ? 'bg-accent-400' : 'bg-slate-600'
              }`}
            />
            <Card>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold text-white">{e.title}</h3>
                  <p className="mt-1 text-sm text-accent-300">
                    {e.company} <span className="text-slate-500">· {e.type}</span>
                  </p>
                </div>
                <span className="rounded-full border border-white/10 px-3 py-1 font-mono text-xs text-slate-400">
                  {e.period}
                </span>
              </div>
              <ul className="mt-5 space-y-2.5">
                {e.bullets.map((b) => (
                  <Bullet key={b}>{b}</Bullet>
                ))}
              </ul>
              {e.stack?.length ? (
                <div className="mt-5 flex flex-wrap gap-2">
                  {e.stack.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              ) : null}
            </Card>
          </li>
        ))}
      </ol>
    </Section>
  )
}

/* -------------------------------- Projects -------------------------------- */

function ProjectCard({ project, index }) {
  const { title, subtitle, description, stack, highlights, github, live, status, image } = project
  return (
    <Card as="article" className="group relative flex flex-col overflow-hidden p-0 hover:-translate-y-1 hover:border-accent-400/30">
      {image ? <Screenshot src={image} alt={`Screenshot of ${title}`} /> : null}
      <div className="relative flex h-24 items-center overflow-hidden border-b border-white/[0.06] bg-gradient-to-br from-accent-500/15 via-accent2-500/5 to-transparent px-6">
        <div className="bg-grid absolute inset-0 opacity-60" />
        <span className="absolute right-5 top-1/2 -translate-y-1/2 font-mono text-5xl font-bold text-white/[0.06] transition group-hover:text-accent-400/10">
          {String(index + 1).padStart(2, '0')}
        </span>
        <div className="relative flex -space-x-2">
          {stack
            .filter((t) => logoForTech(t))
            .slice(0, 5)
            .map((t) => (
              <TechLogo key={t} name={t} size="lg" />
            ))}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-xs uppercase tracking-wider text-accent-300">{subtitle}</p>
        <h3 className="mt-2 text-xl font-semibold text-white">{title}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-slate-400">{description}</p>
        <ul className="mt-5 space-y-2">
          {highlights.map((h) => (
            <Bullet key={h}>{h}</Bullet>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-2">
          {stack.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap gap-3 pt-7">
          {live ? (
            <Button href={live} external className="px-4 py-2.5">
              Live demo <ArrowUpRight size={16} />
            </Button>
          ) : null}
          {github ? (
            <Button href={github} external variant="secondary" className="px-4 py-2.5">
              <Github size={16} /> Source
            </Button>
          ) : null}
          {!live && !github ? (
            <span className="inline-flex items-center gap-2 text-sm text-slate-500">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400/80" /> {status ?? 'Private client project'}
            </span>
          ) : null}
        </div>
      </div>
    </Card>
  )
}

/** A small screenshot of a project, from /public/screens (600×375, 16:10). */
function Screenshot({ src, alt, className = 'w-full' }) {
  return (
    <img
      src={src}
      alt={alt}
      width="600"
      height="375"
      loading="lazy"
      decoding="async"
      className={`block aspect-[16/10] max-w-none border-b border-white/[0.06] object-cover object-top ${className}`}
    />
  )
}

function CaseStudy({ study }) {
  const columns = [
    { title: 'The problem', items: [study.problem] },
    { title: 'How I built it', items: study.approach },
    { title: 'Results', items: study.results },
  ]
  return (
    <div className="relative grid gap-8 border-t border-white/[0.06] p-6 sm:p-10 md:grid-cols-3">
      {columns.map((c) => (
        <div key={c.title}>
          <h4 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent-300">{c.title}</h4>
          {c.items.length === 1 ? (
            <p className="mt-4 text-[15px] leading-relaxed text-slate-300">{c.items[0]}</p>
          ) : (
            <ul className="mt-4 space-y-2.5">
              {c.items.map((it) => (
                <Bullet key={it}>{it}</Bullet>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  )
}

function FeaturedProject({ project }) {
  const { title, subtitle, url, description, highlights, toolGroups, comingSoon, caseStudy } = project
  const host = url.replace(/^https?:\/\//, '')
  const toolCount = toolGroups.reduce((n, g) => n + g.tools.length, 0)

  return (
    <article className="relative overflow-hidden rounded-3xl border border-accent-400/25 bg-gradient-to-br from-accent-400/[0.07] via-white/[0.02] to-transparent">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent-400/20 blur-[100px]" />

      <div className="relative grid gap-10 p-6 sm:p-10 lg:grid-cols-[1fr_1.35fr]">
        <div className="flex flex-col">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-accent-400 px-3 py-1 text-xs font-bold text-slate-950">Featured</span>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/[0.06] px-3 py-1 text-xs font-medium text-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Live
            </span>
          </div>
          <h3 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">{title}</h3>
          <p className="mt-2 font-mono text-sm text-accent-300">{subtitle}</p>
          <p className="mt-5 text-[15px] leading-relaxed text-slate-300">{description}</p>

          <ul className="mt-6 space-y-2.5">
            {highlights.map((h) => (
              <Bullet key={h}>{h}</Bullet>
            ))}
          </ul>

          {comingSoon?.length ? (
            <p className="mt-6 text-sm text-slate-500">
              <span className="font-semibold text-slate-400">Coming soon:</span> {comingSoon.join(' · ')}
            </p>
          ) : null}

          <div className="mt-8 flex flex-wrap gap-3 lg:mt-auto lg:pt-8">
            <Button href={url} external>
              Visit {host} <ArrowUpRight size={16} />
            </Button>
            <Button href={`${url}/#tools`} external variant="secondary">
              Browse all {toolCount} tools
            </Button>
          </div>
        </div>

        <div className="space-y-6">
          {toolGroups.map((g) => (
            <div key={g.title}>
              <div className="mb-3 flex items-center justify-between">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-slate-400">{g.title}</p>
                <span className="font-mono text-xs text-slate-600">{String(g.tools.length).padStart(2, '0')}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {g.tools.map((t) => (
                  <a
                    key={t.path}
                    href={`${url}${t.path}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={t.desc}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-ink-3/70 px-3 py-2.5 sm:px-4 sm:py-3 transition hover:border-accent-400/40 hover:bg-accent-400/[0.05]"
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-[13px] sm:text-sm font-medium text-slate-100 group-hover:text-white">{t.name}</span>
                      <span className="hidden truncate text-xs sm:block text-slate-500">{t.desc}</span>
                    </span>
                    <ArrowUpRight size={15} className="shrink-0 text-slate-600 transition group-hover:text-accent-300" />
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      {caseStudy ? <CaseStudy study={caseStudy} /> : null}
    </article>
  )
}

function LiveSites({ sites }) {
  return (
    <div className="mb-6">
      <div className="mb-4 flex items-center justify-between">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-slate-400">More live PeppyKit sites</p>
        <span className="font-mono text-xs text-slate-600">{String(sites.length).padStart(2, '0')}</span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sites.map(({ name, url, Icon, tools, desc, popular, image }) => (
          <Card
            key={url}
            as="article"
            className="group flex flex-col overflow-hidden p-5 hover:-translate-y-1 hover:border-accent-400/30"
          >
            {image ? <Screenshot src={image} alt={`Screenshot of ${name}`} className="-mx-5 -mt-5 mb-5 w-[calc(100%+2.5rem)]" /> : null}
            <div className="flex items-start justify-between gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-accent-400/20 bg-accent-400/[0.08] text-accent-300">
                <Icon size={20} />
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/[0.06] px-2.5 py-0.5 text-[11px] font-medium text-emerald-200">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Live
              </span>
            </div>
            <h4 className="mt-4 text-lg font-semibold text-white">{name}</h4>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-0.5 font-mono text-xs text-accent-300 hover:text-accent-200"
            >
              {url.replace(/^https?:\/\//, '')}
            </a>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">{desc}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {popular.map((t) => (
                <a
                  key={t.path}
                  href={t.path === '/' ? url : `${url}${t.path}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-white/[0.07] bg-ink-3/70 px-2.5 py-1 text-xs text-slate-300 transition hover:border-accent-400/40 hover:text-white"
                >
                  {t.name}
                </a>
              ))}
            </div>
            <div className="mt-auto flex items-center justify-between pt-5">
              <span className="text-xs text-slate-500">
                {tools} {tools === 1 ? 'tool' : 'tools'}
              </span>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${name}`}
                className="inline-flex items-center gap-1 text-sm font-medium text-accent-300 hover:text-accent-200"
              >
                Visit <ArrowUpRight size={15} />
              </a>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

function Projects() {
  return (
    <Section
      id="projects"
      index="03"
      eyebrow="Projects"
      title="Selected work."
      description="Things I’ve built — from a suite of privacy-first web tools to AI assistants and enterprise dashboards."
    >
      {site.featuredProject ? (
        <div className="mb-6">
          <FeaturedProject project={site.featuredProject} />
        </div>
      ) : null}
      {site.featuredProject?.liveSites?.length ? <LiveSites sites={site.featuredProject.liveSites} /> : null}
      <div className="grid gap-6 md:grid-cols-2">
        {site.projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </div>
    </Section>
  )
}

/* --------------------------------- Skills --------------------------------- */

function Skills() {
  const [primary, ...rest] = site.skills.groups
  return (
    <Section
      id="skills"
      index="04"
      eyebrow="Skills"
      title="My toolkit."
      description="Technologies and practices I use to design, build and ship production-ready applications."
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <Card className="md:col-span-2 lg:col-span-3">
          <GroupHeader group={primary} />
          <div className="mt-5 flex flex-wrap gap-2.5">
            {primary.items.map((it) => (
              <SkillChip key={it} name={it} />
            ))}
          </div>
        </Card>
        {rest.map((g) => (
          <Card key={g.title} className={(g.wide ?? g.items.length > 6) ? 'lg:col-span-2' : ''}>
            <GroupHeader group={g} />
            <div className="mt-5 flex flex-wrap gap-2">
              {g.items.map((it) => (
                <SkillChip key={it} name={it} />
              ))}
            </div>
          </Card>
        ))}
      </div>
    </Section>
  )
}

function GroupHeader({ group }) {
  const { Icon, title, items } = group
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent-400/10 text-accent-300">
          <Icon size={18} />
        </span>
        <h3 className="font-semibold text-white">{title}</h3>
      </div>
      <span className="font-mono text-xs text-slate-500">{String(items.length).padStart(2, '0')}</span>
    </div>
  )
}

/* -------------------------------- Services -------------------------------- */

function Services() {
  return (
    <Section id="services" index="05" eyebrow="Services" title="How I can help." description="What I bring to a team or project.">
      <div className="grid gap-5 sm:grid-cols-2">
        {site.services.map(({ title, Icon, detail, points }) => (
          <Card key={title} className="group hover:border-accent-400/30 hover:bg-white/[0.04]">
            <span className="grid h-12 w-12 place-items-center rounded-xl border border-accent-400/20 bg-accent-400/10 text-accent-300 transition group-hover:scale-105">
              <Icon size={22} />
            </span>
            <h3 className="mt-5 text-lg font-semibold text-white">{title}</h3>
            <p className="mt-2 text-[15px] text-slate-400">{detail}</p>
            <ul className="mt-5 space-y-2 border-t border-white/[0.06] pt-5">
              {points.map((pt) => (
                <Bullet key={pt}>{pt}</Bullet>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </Section>
  )
}

/* -------------------------------- Education ------------------------------- */

function Education() {
  return (
    <Section id="education" index="06" eyebrow="Education" title="Academic background & certifications.">
      <div className="grid gap-5 md:grid-cols-3">
        {site.education.map((edu, i) => (
          <Card key={edu.degree} className={i === 0 ? 'border-accent-400/25 bg-accent-400/[0.03]' : ''}>
            <div className="flex items-center justify-between">
              <GraduationCap size={22} className={i === 0 ? 'text-accent-300' : 'text-slate-500'} />
              <span className="font-mono text-sm text-slate-400">{edu.completed}</span>
            </div>
            <h3 className="mt-5 font-semibold leading-snug text-white">{edu.degree}</h3>
            <p className="mt-2 text-sm text-slate-400">{edu.institute}</p>
            {edu.score ? <p className="mt-1 font-mono text-xs text-accent-300">{edu.score}</p> : null}
          </Card>
        ))}
      </div>

      {site.certifications?.length ? (
        <div className="mt-10">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-slate-400">Certifications</h3>
            <span className="font-mono text-xs text-slate-600">{String(site.certifications.length).padStart(2, '0')}</span>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {site.certifications.map((c) => (
              <li key={c.name}>
                <Card className="flex h-full gap-4 p-5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-accent-400/20 bg-accent-400/10 text-accent-300">
                    <Award size={18} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-medium leading-snug text-white">{c.name}</p>
                    <p className="mt-1 text-sm text-slate-400">
                      {c.issuer}
                      {c.year ? <span className="text-slate-500"> · {c.year}</span> : null}
                    </p>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </Section>
  )
}

/* --------------------------------- Contact -------------------------------- */

function Contact() {
  const channels = [
    { Icon: Mail, label: 'Email', value: site.email, href: `mailto:${site.email}` },
    ...(site.showPhone && site.phone
      ? [{ Icon: Phone, label: 'Phone', value: site.phone, href: `tel:${site.phone.replaceAll(' ', '')}` }]
      : []),
    ...activeSocials
      .filter((s) => s.label !== 'Email')
      .map((s) => ({ Icon: s.Icon, label: s.label, value: 'View profile', href: s.href })),
  ]

  return (
    <Section
      id="contact"
      index="07"
      eyebrow="Contact"
      title="Let’s build something great together."
      description="Whether you have a role, a project or just a question — my inbox is always open. I usually reply within a day."
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-3">
          {channels.map(({ Icon, label, value, href }) => (
            <a
              key={label}
              href={href}
              {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 transition hover:border-accent-400/30 hover:bg-white/[0.04]"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-400/10 text-accent-300">
                <Icon size={19} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-medium uppercase tracking-wider text-slate-500">{label}</span>
                <span className="mt-0.5 block truncate text-[15px] font-medium text-white">{value}</span>
              </span>
              <ArrowUpRight size={18} className="text-slate-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-300" />
            </a>
          ))}
        </div>
        <Card className="p-6 sm:p-8">
          <ContactForm toEmail={site.email} />
        </Card>
      </div>
    </Section>
  )
}

/* --------------------------------- Footer --------------------------------- */

function Footer() {
  const tech = [...new Set(site.skills.groups.flatMap((g) => g.items))].filter((t) => logoForTech(t))
  return (
    <footer className="border-t border-white/[0.06] pt-12 pb-10">
      <div className="marquee-mask overflow-hidden">
        <div className="tech-marquee">
          {[0, 1].map((track) => (
            <div key={track} className="tech-marquee__track" aria-hidden={track === 1 || undefined}>
              {[...tech, ...tech].map((t, i) => (
                <span
                  key={`${t}-${i}`}
                  title={t}
                  className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-2 text-sm text-slate-400"
                >
                  <TechLogo name={t} />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 flex flex-col items-center justify-between gap-4 text-sm text-slate-500 sm:flex-row">
        <p>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <a href="#home" className="inline-flex items-center gap-2 transition hover:text-white">
          Back to top <ArrowUp size={15} />
        </a>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-slate-950"
      >
        Skip to content
      </a>
      <Navbar />
      <main className="mx-auto max-w-6xl px-5 sm:px-8">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Services />
        <Education />
        <Contact />
      </main>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Footer />
      </div>
    </div>
  )
}
