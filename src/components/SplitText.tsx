import { motion, useReducedMotion } from 'framer-motion'

/**
 * Word-by-word masked reveal. `highlight` is a substring rendered with `highlightClass`.
 * Screen readers get the full sentence via aria-label.
 */
export default function SplitText({ text, className = '', highlight, highlightClass = 'text-sky', delay = 0, stagger = 0.06 }: { text: string; className?: string; highlight?: string; highlightClass?: string; delay?: number; stagger?: number }) {
  const reduce = useReducedMotion()
  const hStart = highlight ? text.indexOf(highlight) : -1
  const hEnd = hStart + (highlight?.length ?? 0)
  let pos = 0
  const words = text.split(' ').map((w) => {
    const start = text.indexOf(w, pos)
    pos = start + w.length
    return { w, hl: hStart >= 0 && start >= hStart && start < hEnd }
  })
  return (
    <motion.span
      className={className}
      aria-label={text}
      initial={reduce ? false : 'hidden'}
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -40px 0px' }}
    >
      {words.map(({ w, hl }, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className={`inline-block ${hl ? highlightClass : ''}`}
            variants={{ hidden: { y: '115%', rotate: 4 }, show: { y: 0, rotate: 0, transition: { duration: 0.7, delay: delay + i * stagger, ease: [0.22, 1, 0.36, 1] } } }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </motion.span>
  )
}
