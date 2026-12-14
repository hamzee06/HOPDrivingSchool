import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Seo from '../utils/Seo'
import { PageHero } from '../components/Section'
import CourseCard from '../components/CourseCard'
import CtaBand from '../components/CtaBand'
import { courseCategories, courses } from '../data/courses'

export default function Courses() {
  const [cat, setCat] = useState<(typeof courseCategories)[number]>('All')
  const list = cat === 'All' ? courses : courses.filter((c) => c.category === cat)
  return (
    <>
      <Seo title="Driving Lessons & Courses" description="Explore automatic and manual driving lessons, block bookings, intensive courses and test preparation from HOP Driving School." path="/courses" />
      <PageHero eyebrow="Lessons & courses" title="Driving lessons for every learner" text="Choose a course that fits your experience and schedule. Services marked ‘Details TBC’ are awaiting confirmation from HOP." crumbs={[{ label: 'Home', to: '/' }, { label: 'Courses' }]} />
      <section className="section">
        <div className="container-x">
          <div role="group" aria-label="Filter courses by category" className="mb-8 flex flex-wrap gap-2">
            {courseCategories.map((c) => (
              <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${cat === c ? 'border-navy bg-brand text-navy' : 'border-line bg-white text-navy hover:border-navy hover:underline underline-offset-4'}`}>{c}</button>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">{list.length} courses shown</p>
          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {list.map((c) => (
                <motion.div key={c.slug} layout initial={{ opacity: 0, scale: 0.92, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.92 }} transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}>
                  <CourseCard course={c} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
