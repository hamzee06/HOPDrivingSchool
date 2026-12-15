import { Link, useParams } from 'react-router-dom'
import { ArrowRight, Info, MapPin } from 'lucide-react'
import Seo from '../utils/Seo'
import Button from '../components/Button'
import Reveal from '../components/Reveal'
import { PageHero } from '../components/Section'
import CourseCard from '../components/CourseCard'
import CtaBand from '../components/CtaBand'
import { getLocation, locations } from '../data/locations'
import { courses } from '../data/courses'
import NotFound from './NotFound'

export function AreasCovered() {
  return (
    <>
      <Seo title="Areas We Cover" description="See the areas where HOP Driving School provides driving lessons, and request a lesson in your area." path="/areas-covered" />
      <PageHero eyebrow="Areas we cover" title="Driving lessons near you" text="We only list areas HOP has confirmed it serves. Not sure about your postcode? Ask us." crumbs={[{ label: 'Home', to: '/' }, { label: 'Areas Covered' }]} />
      <section className="section">
        <div className="container-x">
          {locations.some((l) => !l.confirmed) && (
            <div className="mb-8 flex gap-3 rounded-xl border border-line bg-brand-50 p-4 text-sm text-navy"><Info size={18} className="mt-0.5 shrink-0" /><p><strong>Placeholder locations.</strong> Edit <code>src/data/locations.ts</code> with the real service areas and set <code>confirmed: true</code>.</p></div>
          )}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {locations.map((l, i) => (
              <Reveal key={l.slug} delay={(i % 3) * 0.07}>
                <Link to={`/areas-covered/${l.slug}`} className="card group flex h-full flex-col p-6 transition hover:-translate-y-1 hover:shadow-lift">
                  <span className="grid size-12 place-items-center rounded-xl bg-navy text-brand"><MapPin size={24} /></span>
                  <h2 className="mt-4 text-xl font-bold group-hover:underline underline-offset-4">{l.name}</h2>
                  <p className="mt-1 text-sm font-semibold text-muted">{l.confirmed ? l.area : 'Coverage to be confirmed'}</p>
                  <p className="mt-3 flex-1 text-muted">{l.blurb}</p>
                  <span className="mt-4 inline-flex items-center gap-1 font-bold text-navy">View area <ArrowRight size={16} /></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}

export function LocationPage() {
  const { slug } = useParams()
  const l = getLocation(slug)
  if (!l) return <NotFound />
  return (
    <>
      <Seo title={`Driving Lessons in ${l.name} (${l.area})`} description={`Driving lessons and test preparation in ${l.name} (${l.area}) with HOP Driving School. Request a lesson today.`} path={`/areas-covered/${l.slug}`} noindex={!l.confirmed} />
      <PageHero eyebrow="Area" title={`Driving lessons in ${l.name}, ${l.area}`} text={l.blurb} crumbs={[{ label: 'Home', to: '/' }, { label: 'Areas Covered', to: '/areas-covered' }, { label: l.name }]}>
        <Button to="/contact#booking" size="lg">Request a lesson</Button>
      </PageHero>
      <section className="section">
        <div className="container-x">
          {!l.confirmed && <div className="mb-8 flex gap-3 rounded-xl border border-line bg-brand-50 p-4 text-sm text-navy"><Info size={18} className="mt-0.5 shrink-0" />Coverage for this area has not been confirmed by HOP yet. Please enquire first.</div>}
          <h2 className="mb-6 text-2xl font-extrabold">Popular lessons</h2>
          <div className="grid gap-6 md:grid-cols-3">{courses.slice(0, 3).map((c) => <CourseCard key={c.slug} course={c} />)}</div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
