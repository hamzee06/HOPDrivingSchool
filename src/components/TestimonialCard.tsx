import { Star } from 'lucide-react'
import type { Testimonial } from '../data/testimonials'

export default function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <figure className="card flex h-full flex-col p-6">
      <div className="flex items-center justify-between">
        <div className="flex gap-0.5 text-amber-500" role="img" aria-label={`${t.rating} out of 5 stars`}>
          {Array.from({ length: 5 }, (_, i) => <Star key={i} size={18} fill={i < t.rating ? 'currentColor' : 'none'} />)}
        </div>
        {t.sample && <span className="rounded-full bg-mist px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-wide text-muted">Sample</span>}
      </div>
      <blockquote className="mt-4 flex-1 text-[0.97rem] leading-relaxed text-ink">“{t.text}”</blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        {t.photo ? <img src={t.photo} alt="" className="size-10 rounded-full object-cover" loading="lazy" /> : <span className="grid size-10 place-items-center rounded-full bg-brand-50 font-bold text-brand">{t.name[0]}</span>}
        <span className="font-semibold text-navy">{t.name}</span>
      </figcaption>
    </figure>
  )
}
