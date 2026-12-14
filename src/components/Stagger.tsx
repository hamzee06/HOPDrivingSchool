import { motion, useReducedMotion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'

const container = (gap: number): Variants => ({ hidden: {}, show: { transition: { staggerChildren: gap } } })
const item: Variants = { hidden: { opacity: 0, y: 28, scale: 0.98 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } }
const tags = { div: motion.div, ul: motion.ul, ol: motion.ol } as const
const itemTags = { div: motion.div, li: motion.li, article: motion.article } as const

/** Group whose direct <StaggerItem> children rise in one after another when scrolled into view. */
export function Stagger({ children, className = '', as = 'div', gap = 0.08 }: { children: ReactNode; className?: string; as?: keyof typeof tags; gap?: number }) {
  const reduce = useReducedMotion()
  const M = tags[as]
  return (
    <M className={className} variants={container(gap)} initial={reduce ? 'show' : 'hidden'} whileInView="show" viewport={{ once: true, margin: '-60px' }}>
      {children}
    </M>
  )
}

export function StaggerItem({ children, className = '', as = 'div' }: { children: ReactNode; className?: string; as?: keyof typeof itemTags }) {
  const M = itemTags[as]
  return <M className={className} variants={item}>{children}</M>
}
