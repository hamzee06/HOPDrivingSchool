import { Sparkle } from 'lucide-react'

export default function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items]
  return (
    <div className="overflow-hidden bg-brand py-4 text-navy" aria-hidden="true">
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
        {[...row, ...row].map((t, i) => (
          <span key={i} className="flex items-center gap-8 font-display text-lg font-bold uppercase tracking-wider sm:text-xl">
            {t}
            <Sparkle size={16} fill="currentColor" className="text-navy/50" />
          </span>
        ))}
      </div>
    </div>
  )
}
