import { Link } from 'react-router-dom'
import Button from './Button'
import { durationLabel, priceLabel, type Course } from '../data/courses'

/** MYKA-style horizontal course card: price + duration bar on top, image left, text right. */
export default function FeaturedCourseCard({ course }: { course: Course }) {
  return (
    <article className="group overflow-hidden rounded-lg bg-white shadow-card">
      <div className="grid grid-cols-2 text-center text-sm font-extrabold">
        <p className="bg-brand py-2.5 text-navy">{priceLabel(course)}</p>
        <p className="bg-navy py-2.5 text-white">{durationLabel(course)}</p>
      </div>
      <div className="grid sm:grid-cols-[0.8fr_1.2fr]">
        <Link to={`/courses/${course.slug}`} className="relative block min-h-52 overflow-hidden" tabIndex={-1} aria-hidden="true">
          <img src={course.image} alt="" loading="lazy" decoding="async" style={{ objectPosition: course.imagePos }} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
        </Link>
        <div className="flex flex-col p-5 sm:p-6">
          <h3 className="text-lg font-extrabold leading-snug"><Link to={`/courses/${course.slug}`}>{course.title}</Link></h3>
          <p className="mt-2 flex-1 text-[0.93rem] leading-relaxed text-muted">{course.short}</p>
          <div className="mt-4"><Button to={`/courses/${course.slug}`} size="sm">Read More →</Button></div>
        </div>
      </div>
    </article>
  )
}
