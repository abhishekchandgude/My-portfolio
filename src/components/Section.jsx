import { motion as Motion } from 'framer-motion'

export default function Section({ id, index, eyebrow, title, description, children, className = '' }) {
  return (
    <section id={id} className={`py-16 sm:py-20 ${className}`}>
      <Motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '0px 0px -80px 0px' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <header className="max-w-2xl">
          {eyebrow ? (
            <p className="flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent-300">
              {index ? <span className="text-slate-500">{index}</span> : null}
              <span className="h-px w-8 bg-accent-400/50" />
              {eyebrow}
            </p>
          ) : null}
          {title ? (
            <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {title}
            </h2>
          ) : null}
          {description ? (
            <p className="mt-4 text-pretty text-base leading-relaxed text-slate-400">{description}</p>
          ) : null}
        </header>
        <div className="mt-10">{children}</div>
      </Motion.div>
    </section>
  )
}
