import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import ScrollProgress from './ScrollProgress'
import AnnouncementBar from './AnnouncementBar'
import Navbar from './Navbar'
import Footer from './Footer'
import WhatsAppButton from './WhatsAppButton'

/** Scrolls to top on route change, or to the #hash target when present. */
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80)
      return () => clearTimeout(t)
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

const label = (path: string) => {
  const seg = path.split('/').filter(Boolean)[0] ?? 'This page'
  return seg.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase())
}

/** Small notice shown when a not-yet-live page is requested during the staged launch. */
function ComingSoonToast() {
  const { state } = useLocation() as { state: { comingSoon?: string; at?: number } | null }
  const [shown, setShown] = useState<number | null>(null)
  useEffect(() => {
    if (!state?.comingSoon) return
    setShown(state.at ?? Date.now())
    const t = setTimeout(() => setShown(null), 4200)
    return () => clearTimeout(t)
  }, [state])
  return (
    <AnimatePresence>
      {shown && state?.comingSoon && (
        <motion.div key={shown} role="status" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }} className="fixed bottom-24 left-1/2 z-[70] w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 rounded-2xl bg-navy px-5 py-4 text-center text-sm font-semibold text-white shadow-lift ring-1 ring-brand/60 sm:bottom-6">
          <span className="text-brand">{label(state.comingSoon)}</span> is coming soon. You are previewing the homepage.
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function Layout() {
  const { pathname } = useLocation()
  const reduce = useReducedMotion()
  return (
    <>
      <ScrollProgress />
      <ComingSoonToast />
      <a href="#main" className="sr-only z-50 rounded-lg bg-white px-4 py-2 font-semibold focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
      <ScrollManager />
      <AnnouncementBar />
      <Navbar />
      <motion.main id="main" key={pathname} initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
        <Outlet />
      </motion.main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
