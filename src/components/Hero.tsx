import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, CheckCircle2, Star, Tags } from 'lucide-react'
import Button from './Button'
import Magnetic from './Magnetic'
import SplitText from './SplitText'
import { siteConfig } from '../config/siteConfig'

export default function Hero() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '-8%'])
  const fade = (d: number) => (reduce ? {} : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay: d, ease: [0.22, 1, 0.36, 1] as const } })
  const float = (d: number, amp = 8) => (reduce ? {} : { animate: { y: [0, -amp, 0] }, transition: { duration: 5 + d, repeat: Infinity, ease: 'easeInOut' as const, delay: d } })

  return (
    <section ref={ref} className="relative overflow-hidden bg-navy text-white" aria-labelledby="hero-title">
      {/* ambient background */}
      <div className="grid-fade pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="animate-drift pointer-events-none absolute -left-24 top-10 size-[28rem] rounded-full bg-brand/30 blur-3xl" aria-hidden="true" />
      <div className="animate-drift-slow pointer-events-none absolute -right-10 bottom-0 size-[24rem] rounded-full bg-brand/20 blur-3xl" aria-hidden="true" />

      <div className="container-x relative grid items-center gap-12 py-12 lg:grid-cols-[1.05fr_1fr] lg:py-20">
        <motion.div style={reduce ? undefined : { y: copyY }}>
          <motion.span {...fade(0)} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-sky">
            <span className="relative flex size-2"><span className="animate-ring absolute inset-0 rounded-full bg-sky" /><span className="relative size-2 rounded-full bg-sky" /></span>
            {siteConfig.tagline}
          </motion.span>
          <h1 id="hero-title" className="mt-5 text-4xl font-extrabold leading-[1.06] text-white sm:text-5xl lg:text-[3.5rem]">
            <SplitText text="Learn to Drive. Build Confidence. Get on the Road." highlight="Build Confidence." className="!text-white" delay={0.15} />
          </h1>
          <motion.p {...fade(0.7)} className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">
            Professional driving lessons designed around you. Learn essential driving skills, gain confidence and prepare for your driving test with HOP Driving School.
          </motion.p>
          <motion.div {...fade(0.85)} className="mt-8 flex flex-wrap gap-3">
            <Magnetic><Button to="/contact#booking" size="lg">Book Your First Lesson <ArrowRight size={18} /></Button></Magnetic>
            <Magnetic><Button to="/courses" size="lg" variant="ghostLight">Explore Our Courses</Button></Magnetic>
          </motion.div>
          <motion.ul {...fade(1)} className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70">
            {['Beginners welcome', 'Personalised lessons', 'Test preparation'].map((t) => <li key={t} className="flex items-center gap-2"><CheckCircle2 size={16} className="text-sky" />{t}</li>)}
          </motion.ul>
        </motion.div>

        <motion.div {...(reduce ? {} : { initial: { opacity: 0, scale: 0.94, rotate: 1.5 }, animate: { opacity: 1, scale: 1, rotate: 0 }, transition: { duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] } })} className="relative">
          <div className="aspect-[4/3.4] overflow-hidden rounded-3xl shadow-lift ring-1 ring-white/10">
            <motion.img
              src="/images/hero-driver.jpg"
              alt="Learner driver with hands on the steering wheel at dusk"
              width={1400} height={934} fetchPriority="high"
              style={reduce ? undefined : { y: imgY, scale: 1.14 }}
              className="h-full w-full object-cover"
            />
          </div>
          <motion.div {...float(0, 8)} className="absolute -bottom-5 left-4 sm:-left-6">
            <div className="flex items-center gap-3 rounded-2xl bg-white p-3.5 pr-5 text-navy shadow-lift">
              <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand"><Tags size={22} /></span>
              <div><p className="text-xs font-semibold uppercase tracking-wide text-muted">Lessons for</p><p className="font-display font-bold">All experience levels</p></div>
            </div>
          </motion.div>
          <motion.div {...float(1.2, 10)} className="absolute -top-4 right-4 hidden sm:block">
            <div className="flex items-center gap-2 rounded-2xl bg-brand px-4 py-3 text-sm font-bold text-white shadow-lift"><Star size={16} fill="currentColor" />Test-focused coaching</div>
          </motion.div>
        </motion.div>
      </div>

      {/* animated road line */}
      <div className="relative h-8" aria-hidden="true">
        <div className="absolute inset-x-0 bottom-3 h-[3px] road-dash" />
      </div>
    </section>
  )
}
