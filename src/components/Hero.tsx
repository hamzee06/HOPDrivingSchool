import { motion, useReducedMotion } from 'framer-motion'
import Button from './Button'
import BookingForm from './BookingForm'
import SplitText from './SplitText'
import { siteConfig } from '../config/siteConfig'

export default function Hero() {
  const reduce = useReducedMotion()
  const fade = (d: number) => (reduce ? {} : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: d, ease: [0.22, 1, 0.36, 1] as const } })
  return (
    <section className="on-dark relative overflow-hidden bg-royal text-white" aria-labelledby="hero-title">
      <div className="container-x grid items-center gap-10 py-14 lg:grid-cols-2 lg:py-20">
        <div>
          {siteConfig.heroBadge && (
            <motion.span {...fade(0.1)} className="inline-flex items-center rounded-full border border-brand px-4 py-1.5 text-xs font-bold text-brand">★ {siteConfig.heroBadge}</motion.span>
          )}
          <h1 id="hero-title" className="mt-5 text-[2.3rem] font-extrabold leading-[1.1] text-white sm:text-5xl lg:text-[3.4rem]">
            <SplitText text="Hop Behind the Wheel & Pass With Confidence" highlight="Pass With Confidence" className="!text-white" delay={0.2} />
          </h1>
          <motion.p {...fade(0.7)} className="mt-5 max-w-lg text-base leading-relaxed text-white/85 sm:text-lg">
            Friendly, patient, and structured automatic &amp; manual driving lessons across South East London. Learn smart, drive safe, and get test-ready faster.
          </motion.p>
          <motion.div {...fade(0.85)} className="mt-7 flex flex-wrap gap-3">
            <Button to="/courses" variant="yellow" size="lg">Explore All Courses</Button>
            <Button to="/contact#booking" size="lg">Book First Lesson</Button>
          </motion.div>
          <motion.img {...fade(1)} src="/images/DrivingSchool1.jpg" alt="Instructor and learner reviewing notes during a driving lesson" loading="eager" className="mt-8 hidden aspect-[16/10] w-full max-w-md rounded-2xl border-2 border-white/30 object-cover shadow-lift lg:block" style={{ objectPosition: '50% 40%' }} />
        </div>
        <motion.div {...fade(0.5)} className="rounded-2xl border-t-4 border-brand bg-white p-6 text-ink shadow-lift sm:p-8">
          <h2 className="text-2xl font-extrabold">Quick Lesson Enquiry</h2>
          <p className="mb-5 mt-1 text-sm text-muted">Fill in your details and we will reply by email promptly.</p>
          <BookingForm compact quick />
        </motion.div>
      </div>
    </section>
  )
}
