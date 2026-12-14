import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import SplitText from './SplitText'

export function SectionHeading({ eyebrow, title, text, center = false, light = false }: { eyebrow?: string; title: string; text?: string; center?: boolean; light?: boolean }) {
  return (
    <Reveal className={`mb-10 max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <span className={`eyebrow ${light ? '!text-sky' : ''}`}>{eyebrow}</span>}
      <h2 className={`text-3xl font-extrabold leading-tight sm:text-4xl ${light ? '!text-white' : ''}`}><SplitText text={title} stagger={0.045} /></h2>
      {text && <p className={`mt-4 text-lg leading-relaxed ${light ? 'text-white/75' : 'text-muted'}`}>{text}</p>}
    </Reveal>
  )
}

export function PageHero({ eyebrow, title, text, crumbs, children }: { eyebrow?: string; title: string; text?: string; crumbs?: { label: string; to?: string }[]; children?: ReactNode }) {
  return (
    <header className="bg-navy text-white">
      <div className="container-x py-14 sm:py-20">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-white/60">
            <ol className="flex flex-wrap items-center gap-2">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden>/</span>}
                  {c.to ? <Link to={c.to} className="hover:text-white">{c.label}</Link> : <span className="text-white/90" aria-current="page">{c.label}</span>}
                </li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && <span className="eyebrow !text-sky">{eyebrow}</span>}
        <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.1] !text-white sm:text-5xl">{title}</h1>
        {text && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">{text}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </header>
  )
}
