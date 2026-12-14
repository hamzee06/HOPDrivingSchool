import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
export { gsap, ScrollTrigger }

/** Runs `setup` only when the user has not asked for reduced motion; reverts everything on cleanup. */
export function motionSafe(setup: () => void | (() => void)) {
  const mm = gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)', setup)
  return () => mm.revert()
}
