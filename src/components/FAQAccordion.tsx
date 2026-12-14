import { useId, useState } from 'react'
import { Plus } from 'lucide-react'
import { Stagger, StaggerItem } from './Stagger'
import type { Faq } from '../data/faqs'

export default function FAQAccordion({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0)
  const id = useId()
  return (
    <Stagger gap={0.06} className="divide-y divide-line rounded-2xl border border-line bg-white shadow-card">
      {items.map((f, i) => {
        const isOpen = open === i
        return (
          <StaggerItem key={f.q}>
            <h3>
              <button
                id={`${id}-b${i}`}
                aria-expanded={isOpen}
                aria-controls={`${id}-p${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-[1.02rem] font-bold text-navy hover:underline underline-offset-4 sm:px-6"
              >
                {f.q}
                <Plus size={20} className={`shrink-0 text-navy transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`} />
              </button>
            </h3>
            <div id={`${id}-p${i}`} role="region" aria-labelledby={`${id}-b${i}`} className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
              <div className="overflow-hidden"><p className="px-5 pb-5 leading-relaxed text-muted sm:px-6">{f.a}</p></div>
            </div>
          </StaggerItem>
        )
      })}
    </Stagger>
  )
}
