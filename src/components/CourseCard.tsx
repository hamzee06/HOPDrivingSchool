import { Link } from 'react-router-dom'
import { Clock, Tag } from 'lucide-react'
import Button from './Button'
import { courseIcons } from './icons'
import { durationLabel, priceLabel, type Course } from '../data/courses'

export default function CourseCard({ course }: { course: Course }) {
  const Icon = courseIcons[course.icon]
  return (
    <article className="card group flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <Link to={`/courses/${course.slug}`} className="relative block h-44 overflow-hidden" tabIndex={-1} aria-hidden="true">
        <img src={course.image} alt="" loading="lazy" decoding="async" style={{ objectPosition: course.imagePos }} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/70 to-navy/0" />
        <span className="absolute bottom-3 left-3 grid size-10 place-items-center rounded-xl bg-white text-navy shadow-card"><Icon size={20} /></span>
        {course.price && <span className="absolute bottom-3 right-3 rounded-lg bg-navy px-3 py-1.5 font-display text-lg font-extrabold text-brand shadow-card">{course.price}</span>}
        {!course.offered && <span className="absolute right-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-wide text-navy">Details TBC</span>}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold"><Link to={`/courses/${course.slug}`} className="hover:underline underline-offset-4">{course.title}</Link></h3>
        <p className="mt-2 flex-1 text-[0.93rem] leading-relaxed text-muted">{course.short}</p>
        <dl className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink">
          <div className="flex items-center gap-1.5"><Clock size={15} className="text-navy" /><dt className="sr-only">Duration</dt><dd>{durationLabel(course)}</dd></div>
          <div className="flex items-center gap-1.5"><Tag size={15} className="text-navy" /><dt className="sr-only">Price</dt><dd className="font-semibold">{priceLabel(course)}</dd></div>
        </dl>
        <div className="mt-5 grid grid-cols-2 gap-2">
          <Button to={`/courses/${course.slug}`} variant="outline" size="sm">Learn More</Button>
          <Button to={`/contact?course=${course.slug}#booking`} size="sm">Book Now</Button>
        </div>
      </div>
    </article>
  )
}
