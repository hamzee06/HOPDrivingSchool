import { Link } from 'react-router-dom'
import { ArrowRight, Clock, Flame } from 'lucide-react'
import Button from './Button'
import { courseIcons } from './icons'
import { durationLabel, priceLabel, type Course } from '../data/courses'

/** Large "popular course" card with a prominent price, used on the homepage. */
export default function FeaturedCourseCard({ course }: { course: Course }) {
  const Icon = courseIcons[course.icon]
  return (
    <article className="group grid h-full overflow-hidden rounded-3xl border border-line bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift sm:grid-cols-[0.9fr_1.1fr]">
      <Link to={`/courses/${course.slug}`} className="relative block min-h-60 overflow-hidden" tabIndex={-1} aria-hidden="true">
        <img src={course.image} alt="" loading="lazy" decoding="async" style={{ objectPosition: course.imagePos }} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-lg bg-brand px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider text-navy"><Flame size={14} /> Popular</span>
        <span className="absolute bottom-4 left-4 grid size-11 place-items-center rounded-xl bg-white text-navy shadow-card"><Icon size={22} /></span>
      </Link>
      <div className="flex flex-col p-6 sm:p-7">
        <h3 className="text-xl font-extrabold leading-snug"><Link to={`/courses/${course.slug}`} className="hover:underline underline-offset-4">{course.title}</Link></h3>
        <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-muted">{course.short}</p>
        <div className="mt-5 flex items-end justify-between gap-3 border-t border-line pt-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-muted">Price</p>
            <p className="font-display text-4xl font-extrabold leading-none text-navy">{priceLabel(course)}</p>
          </div>
          <p className="flex items-center gap-1.5 rounded-lg bg-mist px-3 py-2 text-sm font-bold text-navy"><Clock size={15} />{durationLabel(course)}</p>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-2">
          <Button to={`/courses/${course.slug}`} variant="outline" size="sm">Learn More</Button>
          <Button to={`/contact?course=${course.slug}#booking`} size="sm">Book Now <ArrowRight size={15} /></Button>
        </div>
      </div>
    </article>
  )
}
