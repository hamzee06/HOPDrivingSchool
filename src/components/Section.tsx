import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import SplitText from './SplitText'
import RouteLine from './RouteLine'

export function SectionHeading({ eyebrow, title, text, center = false, light = false, blue = false }: { eyebrow?: string; title: string; text?: string; center?: boolean; light?: boolean; blue?: boolean }) {
  return (
    <Reveal className={`mb-10 max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <span className={`eyebrow ${light ? '!text-white' : ''} ${blue ? '!text-blue' : ''}`}>{eyebrow}</span>}
      <h2 className={`text-3xl font-extrabold leading-tight sm:text-4xl ${light ? '!text-white' : ''}`}><SplitText text={title} stagger={0.045} /></h2>
      {text && <p className={`mt-4 text-lg leading-relaxed ${light ? 'text-white/75' : 'text-muted'}`}>{text}</p>}
    </Reveal>
  )
}

export function PageHero({ eyebrow, title, text, crumbs, children }: { eyebrow?: string; title: string; text?: string; crumbs?: { label: string; to?: string }[]; children?: ReactNode }) {
  return (
    <header className="bg-white pt-3 sm:pt-4">
      <div className="container-x">
        <div className="on-dark relative overflow-hidden rounded-[28px] bg-royal text-white">
          <div className="grid-fade pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="animate-drift pointer-events-none absolute -left-20 -top-24 size-96 rounded-full bg-white/10 blur-3xl" aria-hidden="true" />
          <RouteLine className="pointer-events-none absolute -right-6 bottom-0 hidden h-[115%] w-[44%] opacity-90 md:block" />
          <div className="relative px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20">
            {crumbs && (
              <nav aria-label="Breadcrumb" className="mb-6 text-sm text-white/60">
                <ol className="flex flex-wrap items-center gap-2">
                  {crumbs.map((c, i) => (
                    <li key={c.label} className="flex items-center gap-2">
                      {i > 0 && <span aria-hidden>/</span>}
                      {c.to ? <Link to={c.to} className="hover:text-white hover:underline">{c.label}</Link> : <span className="text-white/90" aria-current="page">{c.label}</span>}
                    </li>
                  ))}
                </ol>
              </nav>
            )}
            {eyebrow && <span className="eyebrow !text-white">{eyebrow}</span>}
            <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-6xl"><SplitText text={title} className="!text-white" stagger={0.05} /></h1>
            {text && <Reveal delay={0.35}><p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">{text}</p></Reveal>}
            {children && <Reveal delay={0.5}><div className="mt-8 flex flex-wrap gap-3">{children}</div></Reveal>}
          </div>
        </div>
      </div>
    </header>
  )
}
