import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, CalendarCheck, Car, CheckCircle2, HeartHandshake, MapPin, ShieldCheck, Star, Tags, UserCheck, Wallet } from 'lucide-react'
import Seo from '../utils/Seo'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import { SectionHeading } from '../components/Section'
import CourseCard from '../components/CourseCard'
import TestimonialCard from '../components/TestimonialCard'
import InstructorCard from '../components/InstructorCard'
import BlogCard from '../components/BlogCard'
import FAQAccordion from '../components/FAQAccordion'
import CtaBand from '../components/CtaBand'
import { trustIcons } from '../components/icons'
import { siteConfig } from '../config/siteConfig'
import { courses } from '../data/courses'
import { testimonials } from '../data/testimonials'
import { instructors } from '../data/instructors'
import { posts } from '../data/blogs'
import { faqs } from '../data/faqs'
import { locations } from '../data/locations'
import { faqSchema, localBusinessSchema } from '../utils/schema'

const why = [
  { Icon: UserCheck, t: 'Qualified Instructors', d: 'Professional tuition. Verified qualifications are shown once confirmed by HOP.' },
  { Icon: HeartHandshake, t: 'Personalised Lessons', d: 'Learning tailored to your individual progress and confidence.' },
  { Icon: CalendarCheck, t: 'Flexible Scheduling', d: 'Suitable lesson times, where availability allows.' },
  { Icon: Car, t: 'Test Preparation', d: 'Build the skills and confidence you need for the practical test.' },
  { Icon: ShieldCheck, t: 'Safe Learning Environment', d: 'Develop responsible driving habits from your very first lesson.' },
  { Icon: Wallet, t: 'Affordable Packages', d: 'Transparent, configurable pricing with no surprises.' },
]
const steps = [
  { n: '01', t: 'Get in Touch', d: 'Contact us and tell us about your driving experience.' },
  { n: '02', t: 'Choose Your Lessons', d: 'Select a suitable course and schedule.' },
  { n: '03', t: 'Learn and Progress', d: 'Build your driving skills with professional guidance.' },
]

function Hero() {
  const reduce = useReducedMotion()
  const fade = (d: number) => (reduce ? {} : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: d } })
  return (
    <section className="relative overflow-hidden bg-navy text-white" aria-labelledby="hero-title">
      <div className="container-x grid items-center gap-10 py-12 lg:grid-cols-[1.05fr_1fr] lg:py-20">
        <div>
          <motion.span {...fade(0)} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-lime"><span className="size-1.5 rounded-full bg-lime" />{siteConfig.tagline}</motion.span>
          <motion.h1 {...fade(0.08)} id="hero-title" className="mt-5 text-4xl font-extrabold leading-[1.06] !text-white sm:text-5xl lg:text-[3.5rem]">
            Learn to Drive. <span className="text-lime">Build Confidence.</span> Get on the Road.
          </motion.h1>
          <motion.p {...fade(0.16)} className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">
            Professional driving lessons designed around you. Learn essential driving skills, gain confidence and prepare for your driving test with HOP Driving School.
          </motion.p>
          <motion.div {...fade(0.24)} className="mt-8 flex flex-wrap gap-3">
            <Button to="/contact#booking" size="lg">Book Your First Lesson <ArrowRight size={18} /></Button>
            <Button to="/courses" size="lg" variant="ghostLight">Explore Our Courses</Button>
          </motion.div>
          <motion.ul {...fade(0.32)} className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70">
            {['Beginners welcome', 'Personalised lessons', 'Test preparation'].map((t) => <li key={t} className="flex items-center gap-2"><CheckCircle2 size={16} className="text-lime" />{t}</li>)}
          </motion.ul>
        </div>
        <motion.div {...(reduce ? {} : { initial: { opacity: 0, scale: 0.96 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 0.7, delay: 0.1 } })} className="relative">
          <img src="/images/hero-driver.jpg" alt="Learner driver with hands on the steering wheel at dusk" width={1400} height={934} fetchPriority="high" className="aspect-[4/3.4] w-full rounded-3xl object-cover shadow-lift" />
          <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl bg-white p-3.5 pr-5 text-navy shadow-lift sm:-left-6">
            <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand"><Tags size={22} /></span>
            <div><p className="text-xs font-semibold uppercase tracking-wide text-muted">Lessons for</p><p className="font-display font-bold">All experience levels</p></div>
          </div>
          <div className="absolute -top-4 right-4 hidden items-center gap-2 rounded-2xl bg-lime px-4 py-3 text-sm font-bold text-navy shadow-lift sm:flex"><Star size={16} fill="currentColor" />Test-focused coaching</div>
        </motion.div>
      </div>
    </section>
  )
}

export default function Home() {
  const trust = siteConfig.trust
  const featured = courses.slice(0, 6)
  const areas = locations
  return (
    <>
      <Seo
        rawTitle
        title="HOP Driving School | Driving Lessons & Test Preparation"
        description="Professional driving lessons for learners of every level. Automatic and manual lessons, test preparation and flexible booking with HOP Driving School."
        path="/"
        jsonLd={[localBusinessSchema(), faqSchema(faqs)]}
      />
      <Hero />

      {/* D. Trust */}
      <section aria-label="Why HOP" className="border-b border-line bg-white">
        <div className="container-x grid grid-cols-2 gap-6 py-8 lg:grid-cols-4">
          {trust.map((t) => {
            const Icon = trustIcons[t.icon]
            return (
              <div key={t.title} className="flex items-center gap-3.5">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand"><Icon size={24} /></span>
                <div><p className="font-display font-bold leading-tight text-navy">{t.title}</p><p className="text-sm text-muted">{t.text}</p></div>
              </div>
            )
          })}
        </div>
      </section>

      {/* E. About */}
      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="relative">
            <img src="/images/suv-road.jpg" alt="A family-sized car parked on a quiet road" loading="lazy" width={1400} height={933} className="aspect-[4/3.3] w-full rounded-3xl object-cover shadow-card" />
          </Reveal>
          <Reveal delay={0.1}>
            <span className="eyebrow">About HOP</span>
            <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">More Than Driving Lessons. Building Confident Drivers.</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">HOP Driving School helps learners of every background become safe, confident and independent drivers — with lessons shaped around how you learn best.</p>
            <ul className="mt-6 space-y-3">
              {['A commitment to safe driving', 'Professional, patient instruction', 'Lessons shaped around individual learning needs', 'Building real confidence, not just test technique', 'Preparing you for real-world driving'].map((t) => (
                <li key={t} className="flex gap-3"><CheckCircle2 className="mt-0.5 shrink-0 text-brand" size={20} /><span>{t}</span></li>
              ))}
            </ul>
            <Button to="/about" className="mt-8">Read More <ArrowRight size={16} /></Button>
          </Reveal>
        </div>
      </section>

      {/* F. Courses */}
      <section className="section bg-mist" aria-labelledby="courses-h">
        <div className="container-x">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Our Driving Courses" title="Find the right lessons for you" text="Prices, durations and availability are confirmed with HOP — figures shown here are updated from our central configuration." />
            <Button to="/courses" variant="outline" className="mb-10">View all courses</Button>
          </div>
          <h2 id="courses-h" className="sr-only">Driving courses</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((c, i) => <Reveal key={c.slug} delay={(i % 3) * 0.06}><CourseCard course={c} /></Reveal>)}
          </div>
        </div>
      </section>

      {/* G. Why */}
      <section className="section">
        <div className="container-x">
          <SectionHeading center eyebrow="Why HOP" title="Why Learners Choose HOP Driving School" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {why.map(({ Icon, t, d }, i) => (
              <Reveal key={t} delay={(i % 3) * 0.06}>
                <div className="card group h-full p-6 transition duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-lift">
                  <span className="grid size-12 place-items-center rounded-xl bg-brand-50 text-brand transition group-hover:bg-brand group-hover:text-white"><Icon size={24} /></span>
                  <h3 className="mt-5 text-lg font-bold">{t}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* H. How it works */}
      <section className="section bg-navy text-white">
        <div className="container-x">
          <SectionHeading light eyebrow="How it works" title="Three simple steps to get started" />
          <ol className="grid gap-5 md:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.08}>
                <li className="h-full rounded-2xl border border-white/10 bg-white/5 p-7">
                  <span className="font-display text-5xl font-extrabold text-lime/90">{s.n}</span>
                  <h3 className="mt-4 text-xl font-bold !text-white">{s.t}</h3>
                  <p className="mt-2 text-white/70">{s.d}</p>
                </li>
              </Reveal>
            ))}
          </ol>
          <div className="mt-10"><Button to="/contact#booking" size="lg" variant="lime">Start Learning Today</Button></div>
        </div>
      </section>

      {/* I. Instructors */}
      <section className="section">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Our team" title="Meet Our Instructors" text="Placeholder profiles are shown until HOP supplies verified names, photographs and qualifications." />
            <Button to="/instructors" variant="outline" className="mb-10">Meet Our Team</Button>
          </div>
          <div className="grid gap-6 md:grid-cols-3">{instructors.map((i, k) => <Reveal key={i.slug + k} delay={k * 0.06}><InstructorCard i={i} /></Reveal>)}</div>
        </div>
      </section>

      {/* J. Testimonials */}
      <section className="section bg-mist">
        <div className="container-x">
          <SectionHeading eyebrow="Reviews" title="What our learners say" text={siteConfig.reviews.useSamples ? 'These are clearly labelled sample layouts — genuine HOP reviews will replace them.' : undefined} />
          <div className="grid gap-6 md:grid-cols-3">{testimonials.map((t, i) => <Reveal key={i} delay={i * 0.06}><TestimonialCard t={t} /></Reveal>)}</div>
          {siteConfig.reviews.googleReviewsUrl && <div className="mt-8"><Button href={siteConfig.reviews.googleReviewsUrl} external variant="outline">Read our Google reviews</Button></div>}
        </div>
      </section>

      {/* K + L. Success stories & gallery */}
      <section className="section">
        <div className="container-x grid gap-6 lg:grid-cols-2">
          <Reveal className="card flex flex-col justify-between p-8">
            <div>
              <span className="eyebrow">Success stories</span>
              <h2 className="text-2xl font-extrabold sm:text-3xl">Celebrating every pass</h2>
              <p className="mt-3 text-muted">First-time passes and confidence milestones will be shared here, with each student’s permission.</p>
            </div>
            <Button to="/success-stories" variant="outline" className="mt-6 self-start">See success stories</Button>
          </Reveal>
          <Reveal delay={0.08} className="group relative overflow-hidden rounded-2xl">
            <img src="/images/city-dusk.jpg" alt="City traffic at dusk" loading="lazy" className="h-full min-h-60 w-full object-cover transition duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/85 to-navy/10" />
            <div className="absolute bottom-0 p-7 text-white">
              <h2 className="text-2xl font-extrabold !text-white sm:text-3xl">Driving lesson gallery</h2>
              <Link to="/gallery" className="mt-3 inline-flex items-center gap-2 font-bold text-lime hover:underline">View gallery <ArrowRight size={16} /></Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* M. Areas */}
      <section className="section bg-mist">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Areas we cover" title="Learn close to home" text="Service areas are edited in one place. Coverage shown as 'to be confirmed' is not yet a promise of service." />
            <Button to="/areas-covered" variant="outline" className="mb-10">All areas</Button>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {areas.map((a, i) => (
              <Reveal key={a.slug} delay={i * 0.05}>
                <Link to={`/areas-covered/${a.slug}`} className="card group flex h-full items-start gap-4 p-5 transition hover:-translate-y-1 hover:shadow-lift">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand"><MapPin size={22} /></span>
                  <div><h3 className="font-bold group-hover:text-brand">{a.name}</h3><p className="mt-1 text-sm text-muted">{a.confirmed ? a.postcodes : 'Coverage to be confirmed'}</p></div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* N. Blog */}
      <section className="section">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Latest from the blog" title="Tips, guides and test advice" />
            <Button to="/blog" variant="outline" className="mb-10">All articles</Button>
          </div>
          <div className="grid gap-6 md:grid-cols-3">{posts.slice(0, 3).map((p, i) => <Reveal key={p.slug} delay={i * 0.06}><BlogCard post={p} /></Reveal>)}</div>
        </div>
      </section>

      {/* O. FAQ */}
      <section className="section bg-mist">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <SectionHeading eyebrow="FAQ" title="Questions? We’ve got answers" text="Can’t see what you’re looking for? Send us a message and we’ll help." />
            <Button to="/faq" variant="outline">See all FAQs</Button>
          </div>
          <FAQAccordion items={faqs.slice(0, 6)} />
        </div>
      </section>

      <CtaBand />
    </>
  )
}
