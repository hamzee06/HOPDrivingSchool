import { Link, useParams } from 'react-router-dom'
import { CheckCircle2, Clock, Info, Tag, Users } from 'lucide-react'
import Seo from '../utils/Seo'
import Button from '../components/Button'
import Reveal from '../components/Reveal'
import { Stagger, StaggerItem } from '../components/Stagger'
import { PageHero } from '../components/Section'
import FAQAccordion from '../components/FAQAccordion'
import CourseCard from '../components/CourseCard'
import CtaBand from '../components/CtaBand'
import { durationLabel, getCourse, priceLabel, courses } from '../data/courses'
import { breadcrumbSchema, courseSchema, faqSchema } from '../utils/schema'
import NotFound from './NotFound'

export default function CourseDetails() {
  const { slug } = useParams()
  const c = getCourse(slug)
  if (!c) return <NotFound />
  const related = c.related.map((s) => courses.find((x) => x.slug === s)).filter(Boolean) as typeof courses
  const path = `/courses/${c.slug}`
  return (
    <>
      <Seo
        title={c.title}
        description={c.short}
        path={path}
        noindex={!c.offered}
        jsonLd={[breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Courses', path: '/courses' }, { name: c.title, path }]), faqSchema(c.faqs), ...(courseSchema(c) ? [courseSchema(c)!] : [])]}
      />
      <PageHero eyebrow={c.category} title={c.title} text={c.short} crumbs={[{ label: 'Home', to: '/' }, { label: 'Courses', to: '/courses' }, { label: c.title }]}>
        <Button to={`/contact?course=${c.slug}#booking`} size="lg">Book This Course</Button>
        <Button to="/courses" size="lg" variant="ghostLight">All courses</Button>
      </PageHero>
      <div className="container-x section grid gap-10 lg:grid-cols-[1fr_340px]">
        <div className="space-y-12">
          {!c.offered && (
            <div className="flex gap-3 rounded-xl border border-line bg-brand-50 p-4 text-sm text-navy">
              <Info className="mt-0.5 shrink-0" size={18} />
              <p><strong>Draft content.</strong> HOP has not yet confirmed this service. Details, pricing and availability will be updated once confirmed — send an enquiry to ask what is currently offered.</p>
            </div>
          )}
          <Reveal><section><h2 className="text-2xl font-extrabold">About this course</h2><p className="mt-3 text-lg leading-relaxed text-muted">{c.intro}</p></section></Reveal>
          <section>
            <h2 className="text-2xl font-extrabold">Benefits</h2>
            <Stagger as="ul" className="mt-4 grid gap-3 sm:grid-cols-2">{c.benefits.map((b) => <StaggerItem as="li" key={b} className="card flex gap-3 p-4"><CheckCircle2 size={20} className="mt-0.5 shrink-0 text-navy" />{b}</StaggerItem>)}</Stagger>
          </section>
          <section>
            <h2 className="text-2xl font-extrabold">What you will learn</h2>
            <Stagger as="ul" gap={0.07} className="mt-4 space-y-2.5">{c.learn.map((b, i) => <StaggerItem as="li" key={b} className="flex gap-3"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-50 text-xs font-bold text-navy">{i + 1}</span>{b}</StaggerItem>)}</Stagger>
          </section>
          <section><h2 className="text-2xl font-extrabold">Lesson information</h2><p className="mt-3 text-muted">{c.lessonInfo}</p></section>
          <section><h2 className="mb-4 text-2xl font-extrabold">Course FAQs</h2><FAQAccordion items={c.faqs} /></section>
        </div>
        <aside className="lg:sticky lg:top-28 lg:self-start"><Reveal y={30}>
          <div className="card p-6">
            <h2 className="text-lg font-bold">Course summary</h2>
            <dl className="mt-4 space-y-4 text-sm">
              <div className="flex gap-3"><Tag size={18} className="mt-0.5 text-navy" /><div><dt className="font-semibold text-navy">Pricing</dt><dd className="text-muted">{priceLabel(c)}</dd></div></div>
              <div className="flex gap-3"><Clock size={18} className="mt-0.5 text-navy" /><div><dt className="font-semibold text-navy">Duration</dt><dd className="text-muted">{durationLabel(c)}</dd></div></div>
              <div className="flex gap-3"><Users size={18} className="mt-0.5 text-navy" /><div><dt className="font-semibold text-navy">Suitable for</dt><dd className="text-muted">{c.suitableFor}</dd></div></div>
            </dl>
            <Button to={`/contact?course=${c.slug}#booking`} className="mt-6 w-full">Request a Lesson</Button>
            <p className="mt-3 text-center text-xs text-muted">No payment taken — we confirm details with you first.</p>
          </div>
        </Reveal></aside>
      </div>
      <section className="section bg-mist">
        <div className="container-x">
          <h2 className="mb-8 text-2xl font-extrabold">Related courses</h2>
          <Stagger className="grid gap-6 md:grid-cols-3">{related.map((r) => <StaggerItem key={r.slug}><CourseCard course={r} /></StaggerItem>)}</Stagger>
          <p className="mt-6 text-sm text-muted">Need help choosing? <Link to="/contact" className="font-semibold text-navy underline">Contact us</Link>.</p>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
