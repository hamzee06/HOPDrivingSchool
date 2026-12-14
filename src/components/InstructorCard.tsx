import { UserRound, BadgeCheck } from 'lucide-react'
import type { Instructor } from '../data/instructors'

export default function InstructorCard({ i, dark = false }: { i: Instructor; dark?: boolean }) {
  return (
    <article className={`overflow-hidden rounded-2xl border transition duration-300 hover:-translate-y-1 ${dark ? "border-white/10 bg-white/5 text-white hover:bg-white/10" : "card hover:shadow-lift"}`}>
      <div className="relative grid h-56 place-items-center bg-gradient-to-br from-navy-700 to-navy-800">
        {i.photo ? <img src={i.photo} alt={`Portrait of ${i.name}`} loading="lazy" className="h-full w-full object-cover" /> : <UserRound size={72} className="text-white/30" strokeWidth={1.2} />}
        {i.placeholder && <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-wide text-navy">Profile to be supplied</span>}
      </div>
      <div className="p-5">
        <h3 className={`text-lg font-bold ${dark ? "!text-white" : ""}`}>{i.name}</h3>
        <p className={`text-sm font-semibold ${dark ? "text-brand" : "text-navy"}`}>{i.role}</p>
        <p className={`mt-3 text-[0.93rem] leading-relaxed ${dark ? "text-white/70" : "text-muted"}`}>{i.bio}</p>
        <ul className="mt-4 space-y-2 text-sm">
          <li className="flex gap-2"><BadgeCheck size={16} className={`mt-0.5 shrink-0 ${dark ? "text-brand" : "text-navy"}`} /><span>{i.qualifications.length ? i.qualifications.join(', ') : 'Qualifications to be confirmed'}</span></li>
          <li className={dark ? "text-white/70" : "text-muted"}><strong className={dark ? "text-white" : "text-ink"}>Experience:</strong> {i.experience}</li>
          <li className={dark ? "text-white/70" : "text-muted"}><strong className={dark ? "text-white" : "text-ink"}>Approach:</strong> {i.approach}</li>
        </ul>
      </div>
    </article>
  )
}
