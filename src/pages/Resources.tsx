import { ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import Seo from '../utils/Seo'
import Button from '../components/Button'
import { Stagger, StaggerItem } from '../components/Stagger'
import { PageHero } from '../components/Section'
import FAQAccordion from '../components/FAQAccordion'
import CtaBand from '../components/CtaBand'
import { showMe, tellMe } from '../data/showMeTellMe'

function Shell({ title, path, desc, lead, children }: { title: string; path: string; desc: string; lead: string; children: ReactNode }) {
  return (
    <>
      <Seo title={title} description={desc} path={path} />
      <PageHero eyebrow="Resources" title={title} text={lead} crumbs={[{ label: 'Home', to: '/' }, { label: 'Resources' }, { label: title }]} />
      <section className="section"><div className="container-x max-w-4xl space-y-10">{children}</div></section>
      <CtaBand />
    </>
  )
}
const Ext = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="card flex items-center justify-between gap-3 p-4 font-semibold text-navy transition hover:border-navy hover:underline underline-offset-4">{children}<ExternalLink size={16} className="shrink-0" /></a>
)
const note = <p className="text-sm text-muted">Test rules, fees and procedures are set by the DVSA and can change. Always check <a className="font-semibold text-navy underline" href="https://www.gov.uk/driving-test" target="_blank" rel="noopener noreferrer">GOV.UK</a> for the latest official information.</p>

export function ShowMeTellMe() {
  return (
    <Shell title="Show Me, Tell Me Questions" path="/resources/show-me-tell-me" desc="Revise common Show Me, Tell Me vehicle safety questions asked on the UK car driving test." lead="At the start of your practical test the examiner asks one ‘show me’ or ‘tell me’ question about the vehicle. Revise the most common ones here.">
      <div><h2 className="mb-4 text-2xl font-extrabold">Tell me questions</h2><FAQAccordion items={tellMe.map((t) => ({ q: t.q, a: t.a }))} /></div>
      <div><h2 className="mb-4 text-2xl font-extrabold">Show me questions</h2><FAQAccordion items={showMe.map((t) => ({ q: t.q, a: t.a }))} /></div>
      {note}
    </Shell>
  )
}

export function TheoryTest() {
  return (
    <Shell title="Theory Test Resources" path="/resources/theory-test" desc="What to expect from the UK car theory test, and where to find official practice resources." lead="You normally need to pass your theory test before you can book your practical driving test.">
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="card p-6"><h2 className="text-xl font-bold">Multiple choice</h2><p className="mt-2 text-muted">50 questions on road rules, signs and safe driving. The pass mark is 43 out of 50.</p></div>
        <div className="card p-6"><h2 className="text-xl font-bold">Hazard perception</h2><p className="mt-2 text-muted">14 video clips where you click as hazards develop. The pass mark is 44 out of 75.</p></div>
      </div>
      <div><h2 className="mb-4 text-2xl font-extrabold">Official resources</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <Ext href="https://www.gov.uk/theory-test">Theory test on GOV.UK</Ext>
          <Ext href="https://www.gov.uk/book-theory-test">Book your theory test</Ext>
          <Ext href="https://www.gov.uk/guidance/the-highway-code">The Highway Code</Ext>
          <Ext href="https://www.gov.uk/apply-first-provisional-driving-licence">Apply for a provisional licence</Ext>
        </div>
      </div>
      <p className="text-muted">Tip: use only official DVSA material or products licensed by the DVSA for practice, and avoid paying for unofficial booking sites.</p>
      {note}
    </Shell>
  )
}

export function TestPreparation() {
  const steps = [['Be test-ready', 'Your instructor can run mock tests so you know where you stand before booking.'], ['Book your test', 'Book on GOV.UK once you have passed your theory test and feel ready.'], ['Know the format', 'Eyesight check, a Show Me, Tell Me question, general driving, independent driving of around 20 minutes, and a manoeuvre.'], ['Practise test routes', 'Familiarity with local roads helps you focus on driving instead of navigating.'], ['Manage nerves', 'Sleep well, eat beforehand and arrive early. A calm start makes a big difference.']]
  return (
    <Shell title="Driving Test Preparation" path="/resources/driving-test-preparation" desc="How to prepare for the UK practical driving test: format, preparation steps and tips." lead="A clear plan helps you walk into your practical test calm and ready.">
      <Stagger as="ol" className="space-y-4">{steps.map(([t, d], i) => <StaggerItem as="li" key={t} className="card flex gap-4 p-5"><span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand font-bold text-white">{i + 1}</span><div><h2 className="text-lg font-bold">{t}</h2><p className="text-muted">{d}</p></div></StaggerItem>)}</Stagger>
      <div className="flex flex-wrap gap-3"><Button to="/resources/show-me-tell-me" variant="outline">Show Me, Tell Me</Button><Button to="/courses/practical-test-preparation">Test preparation course</Button><Button to="/blog/what-happens-during-a-practical-driving-test" variant="outline">What happens on test day</Button></div>
      {note}
    </Shell>
  )
}

export function FastTrack() {
  return (
    <Shell title="Fast Track Test Information" path="/resources/fast-track-test-information" desc="How to find earlier practical driving test dates, and what to be careful of." lead="Waiting times for practical tests vary by test centre. Here is how learners commonly look for earlier dates.">
      <div className="space-y-4 text-lg leading-relaxed text-muted">
        <p>Only the official DVSA service on GOV.UK issues real test bookings. Cancelled slots appear there as other candidates change their dates, so checking regularly can help you find an earlier test.</p>
        <p>You can also consider test centres within a reasonable distance of where you learn — your instructor can advise which centres suit your routes.</p>
        <p className="rounded-xl border border-line bg-brand-50 p-4 text-base text-navy"><strong>Be careful:</strong> some third-party websites resell test slots at inflated prices. Always book through GOV.UK.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2"><Ext href="https://www.gov.uk/book-driving-test">Book or change your practical test</Ext><Ext href="https://www.gov.uk/driving-test">Driving test on GOV.UK</Ext></div>
      <p className="text-muted">HOP does not currently publish live test dates here. Our <Link to="/courses/intensive-driving-courses" className="font-semibold text-navy underline">intensive courses</Link> can be timed around a test date once you have one.</p>
      {note}
    </Shell>
  )
}
