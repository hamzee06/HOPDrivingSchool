import { useEffect, useRef } from 'react'
import { gsap, motionSafe } from './gsap'

/** Thin progress line that fills as its section scrolls past (GSAP). */
export default function ScrubBar({ className = '' }: { className?: string }) {
  const wrap = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLDivElement>(null)
  useEffect(
    () =>
      motionSafe(() => {
        gsap.fromTo(bar.current, { scaleX: 0 }, { scaleX: 1, ease: 'none', transformOrigin: 'left center', scrollTrigger: { trigger: wrap.current, start: 'top 85%', end: '+=420', scrub: 0.5 } })
      }),
    [],
  )
  return (
    <div ref={wrap} className={`h-[3px] w-full rounded-full bg-white/15 ${className}`} aria-hidden="true">
      <div ref={bar} className="h-full w-full rounded-full bg-brand" />
    </div>
  )
}
