import Seo from '../utils/Seo'
import Reveal from '../components/Reveal'
import { PageHero } from '../components/Section'
import InstructorCard from '../components/InstructorCard'
import CtaBand from '../components/CtaBand'
import { instructors } from '../data/instructors'
import { siteConfig } from '../config/siteConfig'

export default function Instructors() {
  return (
    <>
      <Seo title="Our Driving Instructors" description="Meet the instructors at HOP Driving School — professional, patient and focused on your progress." path="/instructors" />
      <PageHero eyebrow="Our team" title="Meet your instructors" text="Patient, professional tuition tailored to every learner." crumbs={[{ label: 'Home', to: '/' }, { label: 'Instructors' }]} />
      <section className="section">
        <div className="container-x">
          {siteConfig.verifiedAccreditations.length > 0 && <ul className="mb-8 flex flex-wrap gap-2">{siteConfig.verifiedAccreditations.map((a) => <li key={a} className="rounded-full bg-brand-50 px-3 py-1.5 text-sm font-semibold text-brand">{a}</li>)}</ul>}
          <p className="mb-8 rounded-xl border border-dashed border-line bg-mist p-4 text-sm text-muted">Profiles below are placeholders. Names, photographs and qualifications are added in <code>src/data/instructors.ts</code> once HOP provides verified details.</p>
          <div className="grid gap-6 md:grid-cols-3">{instructors.map((i, k) => <Reveal key={k} delay={k * 0.05}><InstructorCard i={i} /></Reveal>)}</div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
