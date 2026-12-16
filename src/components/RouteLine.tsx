import { useEffect, useRef } from 'react'
import { animate, svg, utils } from 'animejs'

/** Decorative winding road that draws itself in a loop (Anime.js SVG line drawing). */
export default function RouteLine({ className = '', color = '#FCC418' }: { className?: string; color?: string }) {
  const root = useRef<SVGSVGElement>(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !root.current) return
    const drawables = svg.createDrawable(root.current.querySelectorAll('.route'))
    const anim = animate(drawables, { draw: ['0 0', '0 1'], duration: 2600, ease: 'inOut(3)', delay: utils.stagger(300) })
    const appear = animate(root.current.querySelectorAll('.stop'), { opacity: [0, 1], duration: 500, delay: utils.stagger(450, { start: 1200 }), ease: 'outQuad' })
    const pulse = animate(root.current.querySelectorAll('.stop'), { scale: [1, 1.5, 1], duration: 1800, delay: utils.stagger(400, { start: 3000 }), loop: true, ease: 'inOutSine' })
    return () => { anim.revert(); appear.revert(); pulse.revert() }
  }, [])
  return (
    <svg ref={root} viewBox="0 0 600 420" fill="none" aria-hidden="true" className={className}>
      <path className="route" d="M12 392 C 120 392 150 270 250 262 S 390 350 450 214 S 520 70 588 36" stroke={color} strokeWidth="5" strokeLinecap="round" />
      <path className="route" d="M12 410 C 140 410 170 292 262 284 S 400 372 462 236 S 536 92 592 62" stroke={color} strokeOpacity=".35" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 12" />
      <circle className="stop" cx="250" cy="262" r="7" fill={color} style={{ transformOrigin: '250px 262px' }} />
      <circle className="stop" cx="450" cy="214" r="7" fill={color} style={{ transformOrigin: '450px 214px' }} />
      <circle className="stop" cx="588" cy="36" r="9" fill={color} style={{ transformOrigin: '588px 36px' }} />
    </svg>
  )
}
