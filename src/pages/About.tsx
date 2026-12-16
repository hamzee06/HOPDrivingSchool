import { HeartHandshake, ShieldCheck, Target, UserCheck } from 'lucide-react'
import Seo from '../utils/Seo'
import Reveal from '../components/Reveal'
import ParallaxImage from '../components/ParallaxImage'
import { Stagger, StaggerItem } from '../components/Stagger'
import { PageHero, SectionHeading } from '../components/Section'
import CtaBand from '../components/CtaBand'
import { siteConfig } from '../config/siteConfig'

const values = [
  { Icon: ShieldCheck, t: 'Safety first', d: 'Every lesson builds safe, responsible habits you will use for life.' },
  { Icon: UserCheck, t: 'Professional instruction', d: 'Clear, calm teaching that respects how you learn.' },
  { Icon: HeartHandshake, t: 'Student-focused', d: 'Lessons adapt to your pace, goals and confidence.' },
  { Icon: Target, t: 'Ready for the real world', d: 'We prepare you for the road, not just the test.' },
]

export default function About() {
  return (
    <>
      <Seo title="About HOP Driving School" description="Learn about HOP Driving School: our commitment to safe driving, professional instruction and building confident drivers." path="/about" />
      <PageHero eyebrow="About us" title="More Than Driving Lessons. Building Confident Drivers." text="HOP Driving School exists to help learners become safe, independent and confident on the road." crumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]} />
      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <ParallaxImage src="/images/DrivingSchool1.jpg" alt="Instructor and learner during a driving lesson, with the instructor taking notes" pos="50% 45%" className="aspect-[4/4.4] rounded-3xl shadow-card" />
          <Reveal delay={0.08}>
            <h2 className="text-3xl font-extrabold">Our story</h2>
            <div className="mt-4 space-y-4 text-lg leading-relaxed text-muted">
              <p>{siteConfig.name} was set up to make learning to drive a clear, supportive and confidence-building experience.</p>
              <p>Whether you are sitting behind the wheel for the first time, returning after a break or getting ready for your practical test, your lessons are shaped around you.</p>
            </div>
            <p className="mt-6 rounded-xl border border-dashed border-line bg-mist p-4 text-sm text-muted"><strong className="text-ink">Editable content:</strong> company history, founding year and instructor credentials will be added here once HOP supplies verified details.</p>
          </Reveal>
        </div>
      </section>
      <section className="section bg-mist">
        <div className="container-x">
          <SectionHeading center eyebrow="What we stand for" title="Our commitments" />
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ Icon, t, d }) => (
              <StaggerItem key={t}>
                <div className="card h-full p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lift"><span className="grid size-12 place-items-center rounded-xl bg-navy text-brand"><Icon size={24} /></span><h3 className="mt-4 text-lg font-bold">{t}</h3><p className="mt-2 text-muted">{d}</p></div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
