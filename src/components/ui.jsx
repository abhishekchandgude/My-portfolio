import { logoForTech } from '../data/techIcons'

export function Card({ children, className = '', as: Component = 'div' }) {
  const padding = /(^|\s)p-\d/.test(className) ? '' : 'p-6'
  return (
    <Component
      className={`surface rounded-2xl border border-white/[0.08] bg-white/[0.025] ${padding} transition-all duration-300 hover:border-white/15 ${className}`}
    >
      {children}
    </Component>
  )
}

/** Logo on a light tile so dark brand marks (GitHub, Next.js, Vercel…) stay visible. */
export function TechLogo({ name, size = 'sm' }) {
  const src = logoForTech(name)
  if (!src) return null
  const box = size === 'lg' ? 'h-11 w-11 rounded-full p-2.5 shadow-lg ring-2 ring-ink-2' : 'h-5 w-5 rounded p-[3px]'
  return (
    <span className={`grid shrink-0 place-items-center bg-[#fff] ${box}`} title={name}>
      <img
        src={src}
        alt=""
        loading="lazy"
        className="h-full w-full object-contain"
        onError={(e) => (e.currentTarget.parentElement.style.display = 'none')}
      />
    </span>
  )
}

export function Tag({ children }) {
  return (
    <span className="rounded-md border border-accent-400/15 bg-accent-400/[0.06] px-2.5 py-1 font-mono text-[11px] font-medium text-accent-200">
      {children}
    </span>
  )
}

export function SkillChip({ name }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-[13px] font-medium text-slate-200">
      {logoForTech(name) ? (
        <TechLogo name={name} />
      ) : (
        <span className="h-1.5 w-1.5 rounded-full bg-accent-400/70" />
      )}
      {name}
    </span>
  )
}

const buttonStyles = {
  primary:
    'bg-accent-400 text-slate-950 shadow-lg shadow-accent-500/20 hover:bg-accent-300 hover:shadow-accent-400/30',
  secondary: 'border border-white/15 bg-white/[0.03] text-white hover:border-white/30 hover:bg-white/[0.06]',
  ghost: 'text-slate-300 hover:text-white',
}

export function Button({ href, variant = 'primary', children, className = '', external, ...props }) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-300 focus-visible:ring-offset-2 focus-visible:ring-offset-ink disabled:cursor-not-allowed disabled:opacity-50 ${buttonStyles[variant]} ${className}`

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...props}
      >
        {children}
      </a>
    )
  }
  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}

export function Bullet({ children }) {
  return (
    <li className="flex gap-3 text-[15px] leading-relaxed text-slate-300">
      <span className="mt-[0.6rem] h-1 w-3 shrink-0 rounded-full bg-accent-400/80" />
      <span>{children}</span>
    </li>
  )
}
