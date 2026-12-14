import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

type Variant = 'primary' | 'dark' | 'outline' | 'light' | 'ghostLight' | 'white'
const styles: Record<Variant, string> = {
  primary: 'btn-shine bg-brand text-navy hover:bg-brand-600',
  dark: 'bg-navy text-white hover:bg-navy-700',
  outline: 'border border-navy/20 bg-white text-navy hover:border-navy hover:bg-navy hover:text-white',
  light: 'bg-white text-navy hover:bg-mist',
  ghostLight: 'border border-white/30 text-white hover:bg-white hover:text-navy',
  white: 'bg-white text-navy hover:bg-brand',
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
  const cls = `inline-flex items-center justify-center gap-2 rounded-xl font-bold transition duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60 [&>svg:last-child]:transition-transform hover:[&>svg:last-child]:translate-x-1 ${
    size === 'lg' ? 'px-7 py-4 text-base' : size === 'sm' ? 'px-4 py-2 text-sm' : 'px-5 py-3 text-[0.95rem]'
  } ${styles[variant]} ${className}`
  if (to) return <Link to={to} className={cls}>{children}</Link>
  if (href) return <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{children}</a>
  return <button className={cls} {...rest}>{children}</button>
}
