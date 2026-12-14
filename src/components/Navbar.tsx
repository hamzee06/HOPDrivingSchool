import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, Menu, X } from 'lucide-react'
import Logo from './Logo'
import Button from './Button'
import { courses } from '../data/courses'

const resources = [
  { to: '/resources/show-me-tell-me', label: 'Show Me, Tell Me Questions' },
  { to: '/resources/theory-test', label: 'Theory Test Resources' },
  { to: '/resources/driving-test-preparation', label: 'Driving Test Preparation' },
  { to: '/resources/fast-track-test-information', label: 'Fast Track Test Information' },
  { to: '/success-stories', label: 'Student Success Stories' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/faq', label: 'FAQ' },
]

const linkCls = ({ isActive }: { isActive: boolean }) =>
  `relative rounded-lg px-3 py-2 text-[0.92rem] font-semibold transition-colors after:absolute after:inset-x-3 after:bottom-0.5 after:h-0.5 after:origin-left after:rounded-full after:bg-navy after:transition-transform after:duration-300 hover:underline underline-offset-4 hover:after:scale-x-100 ${isActive ? 'text-navy after:scale-x-100' : 'text-navy after:scale-x-0'}`

function Dropdown({ label, items, to }: { label: string; items: { to: string; label: string }[]; to?: string }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const loc = useLocation()
  useEffect(() => setOpen(false), [loc.pathname])
  useEffect(() => {
    const onDoc = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false) }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey) }
  }, [])
  return (
    <div className="relative" ref={ref} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1 rounded-lg px-3 py-2 text-[0.92rem] font-semibold text-navy transition-colors hover:underline underline-offset-4"
      >
        {label}
        <ChevronDown size={15} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} transition={{ duration: 0.18 }} className="absolute left-0 top-full z-50 pt-2">
          <ul className="card min-w-72 p-2 shadow-lift">
            {to && (
              <li>
                <Link to={to} className="block rounded-lg px-3 py-2 text-sm font-bold text-navy hover:bg-brand-50">View all →</Link>
              </li>
            )}
            {items.map((i) => (
              <li key={i.to}>
                <Link to={i.to} className="block rounded-lg px-3 py-2 text-sm font-medium text-ink hover:bg-mist hover:underline underline-offset-4">{i.label}</Link>
              </li>
            ))}
          </ul>
        </motion.div>
      )}
      </AnimatePresence>
    </div>
  )
}

export default function Navbar() {
  const [mobile, setMobile] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [sub, setSub] = useState<string | null>(null)
  const loc = useLocation()
  useEffect(() => { setMobile(false); setSub(null) }, [loc.pathname])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    document.body.style.overflow = mobile ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobile])

  const courseItems = courses.map((c) => ({ to: `/courses/${c.slug}`, label: c.title }))
  return (
    <header className={`sticky top-0 z-40 border-b bg-white transition-shadow ${scrolled ? 'border-line shadow-card' : 'border-transparent'}`}>
      <div className="container-x flex h-[72px] items-center justify-between gap-4">
        <Link to="/" aria-label="HOP Driving School home"><Logo /></Link>

        <nav aria-label="Primary" className="hidden items-center xl:flex">
          <NavLink to="/" end className={linkCls}>Home</NavLink>
          <NavLink to="/about" className={linkCls}>About</NavLink>
          <Dropdown label="Lessons & Courses" items={courseItems} to="/courses" />
          <NavLink to="/areas-covered" className={linkCls}>Areas Covered</NavLink>
          <NavLink to="/instructors" className={linkCls}>Instructors</NavLink>
          <Dropdown label="Resources" items={resources} />
          <NavLink to="/blog" className={linkCls}>Blog</NavLink>
          <NavLink to="/contact" className={linkCls}>Contact</NavLink>
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden sm:block"><Button to="/contact#booking" size="sm">Book Your Lesson</Button></span>
          <button
            className="rounded-lg p-2 text-navy hover:bg-mist xl:hidden"
            aria-label={mobile ? 'Close menu' : 'Open menu'}
            aria-expanded={mobile}
            aria-controls="mobile-nav"
            onClick={() => setMobile((m) => !m)}
          >
            {mobile ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
      {mobile && (
        <motion.nav initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }} id="mobile-nav" aria-label="Mobile" className="absolute inset-x-0 top-full h-[calc(100dvh-72px)] overflow-y-auto border-t border-line bg-white xl:hidden">
          <div className="container-x flex flex-col py-4">
            {[['/', 'Home'], ['/about', 'About'], ['/areas-covered', 'Areas Covered'], ['/instructors', 'Instructors'], ['/blog', 'Blog'], ['/contact', 'Contact']].map(([to, l]) => (
              <Link key={to} to={to} className="border-b border-line py-3.5 font-display text-lg font-bold text-navy">{l}</Link>
            ))}
            {([['Lessons & Courses', [{ to: '/courses', label: 'All courses' }, ...courseItems]], ['Resources', resources]] as const).map(([label, items]) => (
              <div key={label} className="border-b border-line">
                <button className="flex w-full items-center justify-between py-3.5 font-display text-lg font-bold text-navy" aria-expanded={sub === label} onClick={() => setSub(sub === label ? null : label)}>
                  {label}<ChevronDown className={`transition-transform ${sub === label ? 'rotate-180' : ''}`} />
                </button>
                {sub === label && (
                  <ul className="pb-3 pl-3">
                    {items.map((i) => <li key={i.to}><Link to={i.to} className="block py-2 text-[0.95rem] font-medium text-muted hover:underline underline-offset-4">{i.label}</Link></li>)}
                  </ul>
                )}
              </div>
            ))}
            <Button to="/contact#booking" size="lg" className="mt-6">Book Your Lesson</Button>
          </div>
        </motion.nav>
      )}
      </AnimatePresence>
    </header>
  )
}
