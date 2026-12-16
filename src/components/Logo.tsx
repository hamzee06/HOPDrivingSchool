import { siteConfig } from '../config/siteConfig'

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3" aria-label={siteConfig.name}>
      <svg width="52" height="52" viewBox="0 0 64 64" aria-hidden="true">
        <rect width="64" height="64" rx="14" fill={light ? '#FCC418' : '#0B0B0B'} />
        <path d="M14 46V18h8v10h10V18h8v28h-8V35H22v11z" fill={light ? '#0B0B0B' : '#fff'} />
        <circle cx="48" cy="44" r="5" fill={light ? '#0B0B0B' : '#FCC418'} />
      </svg>
      <span className={`font-display text-3xl font-extrabold leading-none tracking-tight ${light ? 'text-white' : 'text-navy'}`}>
        HOP
        <span className={`mt-1 block text-[0.8rem] font-bold uppercase tracking-[0.14em] ${light ? 'text-white' : 'text-navy'}`}>Driving School</span>
      </span>
    </span>
  )
}
