import { siteConfig } from '../config/siteConfig'

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5" aria-label={siteConfig.name}>
      <svg width="38" height="38" viewBox="0 0 64 64" aria-hidden="true">
        <rect width="64" height="64" rx="14" fill={light ? '#F9EC31' : '#0B0B0B'} />
        <path d="M14 46V18h8v10h10V18h8v28h-8V35H22v11z" fill={light ? '#0B0B0B' : '#fff'} />
        <circle cx="48" cy="44" r="5" fill={light ? '#0B0B0B' : '#F9EC31'} />
      </svg>
      <span className={`font-display text-lg font-extrabold leading-none tracking-tight ${light ? 'text-white' : 'text-navy'}`}>
        HOP
        <span className={`block text-[0.62rem] font-semibold uppercase tracking-[0.2em] ${light ? 'text-white/60' : 'text-muted'}`}>Driving School</span>
      </span>
    </span>
  )
}
