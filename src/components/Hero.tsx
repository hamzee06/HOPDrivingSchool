import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Button from './Button'
import ParallaxImage from './ParallaxImage'
import SplitText from './SplitText'
import { siteConfig } from '../config/siteConfig'

export default function Hero() {
  const reduce = useReducedMotion()
  const fade = (d: number) => (reduce ? {} : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: d, ease: [0.22, 1, 0.36, 1] as const } })
  return (
    <section className="on-dark relative flex min-h-[520px] items-center overflow-hidden bg-navy text-white sm:min-h-[600px]" aria-labelledby="hero-title">
      <ParallaxImage eager src="/images/DrivingSchool2.jpg" alt="View from inside a car during a driving lesson, with the road ahead and a route notebook" amount={6} className="absolute inset-0" pos="50% 62%" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/20" aria-hidden="true" />
      <div className="container-x relative py-16">
        <div className="max-w-2xl">
          <motion.p {...fade(0.1)} className="text-sm font-bold uppercase tracking-[0.2em] text-brand">Welcome To {siteConfig.name}</motion.p>
          <h1 id="hero-title" className="mt-4 text-[2.4rem] font-extrabold leading-[1.1] text-white sm:text-6xl">
            <SplitText text="Learn to Drive. Build Confidence. Get on the Road." highlight="Build Confidence." className="!text-white" delay={0.2} />
          </h1>
          <motion.p {...fade(0.7)} className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
            Professional driving lessons designed around you, from your very first session to test day.
          </motion.p>
          <motion.div {...fade(0.85)} className="mt-8">
            <Button to="/courses" size="lg">Explore Services <ArrowRight size={18} /></Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
