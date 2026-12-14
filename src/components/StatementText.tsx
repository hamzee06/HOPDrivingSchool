import { useEffect, useRef } from 'react'
import { gsap, motionSafe } from './gsap'

/** Large statement whose words light up as you scroll through it (GSAP scrub). */
export default function StatementText({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  useEffect(
    () =>
      motionSafe(() => {
        const words = ref.current!.querySelectorAll('.st-w')
        gsap.fromTo(words, { color: '#c9c9c9' }, { color: '#0b0b0b', stagger: 0.12, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 82%', end: 'bottom 48%', scrub: true } })
      }),
    [],
  )
  return (
    <p ref={ref} className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} aria-hidden="true" className="st-w">{w} </span>
      ))}
    </p>
  )
}
