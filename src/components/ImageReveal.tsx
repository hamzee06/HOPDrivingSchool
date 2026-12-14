import { motion, useReducedMotion } from 'framer-motion'

/** Image that wipes open (clip-path) and settles from a slight zoom when scrolled into view. */
export default function ImageReveal({ src, alt, className = '', pos = '50% 50%' }: { src: string; alt: string; className?: string; pos?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={reduce ? false : { clipPath: 'inset(0 0 100% 0 round 24px)' }}
      whileInView={{ clipPath: 'inset(0 0 0% 0 round 24px)' }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        style={{ objectPosition: pos }}
        className="h-full w-full object-cover"
        initial={reduce ? false : { scale: 1.25 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      />
    </motion.div>
  )
}
