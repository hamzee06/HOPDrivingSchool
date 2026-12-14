import { useEffect, useRef } from 'react'
import { gsap, motionSafe } from './gsap'

/** Image that drifts inside its frame as the page scrolls (GSAP ScrollTrigger, scrubbed). */
export default function ParallaxImage({ src, alt, className = '', pos = '50% 50%', amount = 9, eager = false }: { src: string; alt: string; className?: string; pos?: string; amount?: number; eager?: boolean }) {
  const box = useRef<HTMLDivElement>(null)
  const img = useRef<HTMLImageElement>(null)
  useEffect(
    () =>
      motionSafe(() => {
        gsap.fromTo(img.current, { yPercent: -amount }, { yPercent: amount, ease: 'none', scrollTrigger: { trigger: box.current, start: 'top bottom', end: 'bottom top', scrub: 0.6 } })
      }),
    [amount],
  )
  return (
    <div ref={box} className={`overflow-hidden ${className}`}>
      <img ref={img} src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} {...(eager ? { fetchPriority: 'high' as const } : {})} decoding="async" style={{ objectPosition: pos }} className="h-full w-full scale-[1.22] object-cover will-change-transform" />
    </div>
  )
}
