import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Route } from 'lucide-react'
import Button from './Button'
import Magnetic from './Magnetic'
import ParallaxImage from './ParallaxImage'
import RouteLine from './RouteLine'
import SplitText from './SplitText'
import { siteConfig } from '../config/siteConfig'

export default function Hero() {
  const reduce = useReducedMotion()
  const fade = (d: number) => (reduce ? {} : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay: d, ease: [0.22, 1, 0.36, 1] as const } })
  const float = (d: number, amp = 8) => (reduce ? {} : { animate: { y: [0, -amp, 0] }, transition: { duration: 5 + d, repeat: Infinity, ease: 'easeInOut' as const, delay: d } })

  return (
    <section className="bg-white pb-6 pt-3 sm:pt-4" aria-labelledby="hero-title">
      <div className="container-x">
        <motion.div
          {...(reduce ? {} : { initial: { opacity: 0, scale: 0.97 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } })}
          className="on-dark relative flex min-h-[620px] items-end overflow-hidden rounded-[28px] bg-navy text-white sm:min-h-[680px]"
        >
          <ParallaxImage eager src="/images/DrivingSchool2.jpg" alt="View from inside a car during a driving lesson, with the road ahead and a route notebook" amount={7} className="absolute inset-0" pos="50% 62%" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/10" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-transparent" aria-hidden="true" />

          {/* Floating info + route */}
          <motion.div {...float(0.4, 9)} className="absolute right-5 top-5 hidden w-60 rounded-2xl bg-white p-4 text-navy shadow-lift md:block lg:right-8 lg:top-8">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted"><Route size={14} /> Your route to a licence</p>
            <RouteLine className="mt-2 h-24 w-full" color="#0B0B0B" />
            <p className="mt-1 font-display text-sm font-bold">Lesson by lesson, at your pace</p>
          </motion.div>

          <div className="relative w-full max-w-3xl p-6 pb-9 sm:p-10 sm:pb-12 lg:p-14">
            <motion.span {...fade(0.1)} className="inline-flex items-center gap-2 rounded-lg bg-white/15 px-3 py-1.5 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-white backdrop-blur">
              <span className="relative flex size-2"><span className="animate-ring absolute inset-0 rounded-full bg-brand" /><span className="relative size-2 rounded-full bg-brand" /></span>
              {siteConfig.tagline}
            </motion.span>
            <h1 id="hero-title" className="mt-5 text-[2.5rem] font-extrabold leading-[1.05] text-white sm:text-6xl">
              <SplitText text="Learn to Drive. Build Confidence. Get on the Road." highlight="Build Confidence." className="!text-white" delay={0.2} />
            </h1>
            <motion.p {...fade(0.8)} className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              Professional driving lessons designed around you. Learn essential driving skills, gain confidence and prepare for your driving test with HOP Driving School.
            </motion.p>
            <motion.div {...fade(0.95)} className="mt-8 flex flex-wrap gap-3">
              <Magnetic><Button to="/contact#booking" size="lg">Book Your First Lesson <ArrowRight size={18} /></Button></Magnetic>
              <Magnetic><Button to="/courses" size="lg" variant="white">Explore Our Courses</Button></Magnetic>
            </motion.div>
            <motion.p {...fade(1.1)} className="mt-6 text-sm text-white/65">Beginners welcome · Personalised lessons · Test preparation</motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
