import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, Menu, X } from 'lucide-react'
import Logo from './Logo'
import { Facebook, Instagram } from './BrandIcons'
import { hasEmail, hasPhone, siteConfig, telHref } from '../config/siteConfig'

const more = [
  { to: '/instructors', label: 'Instructors' },
  { to: '/resources/show-me-tell-me', label: 'Show Me, Tell Me Questions' },
  { to: '/resources/theory-test', label: 'Theory Test Resources' },
  { to: '/resources/driving-test-preparation', label: 'Driving Test Preparation' },
  { to: '/resources/fast-track-test-information', label: 'Fast Track Test Information' },
  { to: '/success-stories', label: 'Success Stories' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/faq', label: "FAQ's" },
  { to: '/contact', label: 'Contact' },
  { to: '/privacy-policy', label: 'Privacy Policy' },
  { to: '/terms-and-conditions', label: 'Terms & Conditions' },
]

const linkCls = ({ isActive }: { isActive: boolean }) =>
  `relative rounded-md px-3 py-2 text-[0.85rem] font-bold uppercase tracking-wide transition-colors after:absolute after:inset-x-3 after:bottom-0 after:h-[3px] after:bg-brand ${isActive ? 'text-navy after:block' : 'text-navy after:hidden'}`

function Dropdown({ label, items }: { label: string; items: { to: string; label: string }[] }) {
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
        className="flex items-center gap-1 rounded-md px-3 py-2 text-[0.85rem] font-bold uppercase tracking-wide text-navy transition-colors hover:underline underline-offset-4"
      >
        {label}
        <ChevronDown size={15} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} transition={{ duration: 0.18 }} className="absolute left-0 top-full z-50 pt-2">
          <ul className="card min-w-72 p-2 shadow-lift">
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

  return (
    <header className={`sticky top-0 z-40 border-b bg-white transition-shadow ${scrolled ? 'border-line shadow-card' : 'border-transparent'}`}>
      <div className="container-x flex h-[72px] items-center justify-between gap-4">
        <Link to="/" aria-label="HOP Driving School home"><Logo /></Link>

        <nav aria-label="Primary" className="hidden items-center xl:flex">
          <NavLink to="/" end className={linkCls}>Home</NavLink>
          <NavLink to="/about" className={linkCls}>About Us</NavLink>
          <NavLink to="/courses" className={linkCls}>Courses</NavLink>
          <NavLink to="/areas-covered" className={linkCls}>Area&apos;s Covered</NavLink>
          <NavLink to="/blog" className={linkCls}>Blog</NavLink>
          <Dropdown label="More" items={more} />
        </nav>

        <div className="flex items-center gap-2">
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

      {(hasEmail() || hasPhone() || siteConfig.social.instagram || siteConfig.social.facebook) && (
        <div className="hidden bg-navy text-white md:block">
          <div className="container-x flex h-9 items-center justify-between text-[0.8rem]">
            <div className="flex gap-6">
              {hasEmail() && <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-brand">{siteConfig.contact.email}</a>}
              {hasPhone() && <a href={telHref()} className="hover:text-brand">{siteConfig.contact.phone}</a>}
            </div>
            <div className="flex gap-3">
              {siteConfig.social.instagram && <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-brand"><Instagram size={15} /></a>}
              {siteConfig.social.facebook && <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-brand"><Facebook size={15} /></a>}
            </div>
          </div>
        </div>
      )}

      <AnimatePresence>
      {mobile && (
        <motion.nav initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }} id="mobile-nav" aria-label="Mobile" className="absolute inset-x-0 top-full h-[calc(100dvh-72px)] overflow-y-auto border-t border-line bg-white xl:hidden">
          <div className="container-x flex flex-col py-4">
            {[['/', 'Home'], ['/about', 'About Us'], ['/courses', 'Courses'], ['/areas-covered', "Area's Covered"], ['/blog', 'Blog']].map(([to, l]) => (
              <Link key={to} to={to} className="border-b border-line py-3.5 font-display text-base font-bold uppercase tracking-wide text-navy">{l}</Link>
            ))}
            <div className="border-b border-line">
              <button className="flex w-full items-center justify-between py-3.5 font-display text-base font-bold uppercase tracking-wide text-navy" aria-expanded={sub === 'More'} onClick={() => setSub(sub === 'More' ? null : 'More')}>
                More<ChevronDown className={`transition-transform ${sub === 'More' ? 'rotate-180' : ''}`} />
              </button>
              {sub === 'More' && (
                <ul className="pb-3 pl-3">
                  {more.map((i) => <li key={i.to}><Link to={i.to} className="block py-2 text-[0.95rem] font-medium text-muted">{i.label}</Link></li>)}
                </ul>
              )}
            </div>
          </div>
        </motion.nav>
      )}
      </AnimatePresence>
    </header>
  )
}
