import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

type Variant = 'primary' | 'dark' | 'outline' | 'light' | 'ghostLight' | 'white'
const styles: Record<Variant, string> = {
  primary: 'btn-shine bg-brand text-white hover:bg-brand-600 shadow-sm',
  dark: 'bg-navy text-white hover:bg-navy-700',
  outline: 'border border-navy/20 bg-white text-navy hover:border-brand hover:text-brand',
  light: 'bg-white text-navy hover:bg-mist',
  ghostLight: 'border border-white/30 text-white hover:bg-white/10',
  white: 'bg-white text-navy hover:bg-brand-50',
}

interface Props {
  to?: string
  href?: string
  variant?: Variant
  size?: 'md' | 'lg' | 'sm'
  children: ReactNode
  className?: string
  onClick?: () => void
  type?: 'button' | 'submit'
  disabled?: boolean
  external?: boolean
}

export default function Button({ to, href, variant = 'primary', size = 'md', children, className = '', external, ...rest }: Props) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition duration-200 active:scale-[0.98] disabled:opacity-60 disabled:pointer-events-none ${
    size === 'lg' ? 'px-7 py-4 text-base' : size === 'sm' ? 'px-4 py-2 text-sm' : 'px-5 py-3 text-[0.95rem]'
  } ${styles[variant]} ${className}`
  if (to) {
    // hash links within the same route are handled by ScrollManager
    return <Link to={to} className={cls}>{children}</Link>
  }
  if (href) {
    return <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{children}</a>
  }
  return <button className={cls} {...rest}>{children}</button>
}
