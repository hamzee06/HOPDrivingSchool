import { useEffect, useRef } from 'react'
import { animate, svg, utils } from 'animejs'

/** Success tick that draws itself (Anime.js). */
export default function CheckDraw({ size = 72 }: { size?: number }) {
  const root = useRef<SVGSVGElement>(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !root.current) return
    const a = animate(svg.createDrawable(root.current.querySelectorAll('.d')), { draw: ['0 0', '0 1'], duration: 900, ease: 'outCubic', delay: utils.stagger(350) })
    return () => { a.revert() }
  }, [])
  return (
    <svg ref={root} width={size} height={size} viewBox="0 0 72 72" fill="none" aria-hidden="true" className="mx-auto">
      <circle className="d" cx="36" cy="36" r="30" stroke="#0B0B0B" strokeWidth="4" />
      <path className="d" d="M22 37l10 10 19-22" stroke="#0B0B0B" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
