import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, CalendarCheck, Car, CheckCircle2, HeartHandshake, MapPin, ShieldCheck, UserCheck, Wallet } from 'lucide-react'
import Seo from '../utils/Seo'
import Hero from '../components/Hero'
import Marquee from '../components/Marquee'
import SplitText from '../components/SplitText'
import StatementText from '../components/StatementText'
import ScrubBar from '../components/ScrubBar'
import ParallaxImage from '../components/ParallaxImage'
import { Stagger, StaggerItem } from '../components/Stagger'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import { SectionHeading } from '../components/Section'
import FeaturedCourseCard from '../components/FeaturedCourseCard'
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

export default function Home() {
  const trust = siteConfig.trust
  const featured = courses.filter((c) => c.popular).slice(0, 2)
  const areas = locations
  return (
    <>
      <Seo
        rawTitle
        title="HOP Driving School | Driving Lessons & Test Preparation"
        description="Professional driving lessons for learners of every level. Automatic and manual lessons, test preparation and flexible booking with HOP Driving School."
        path="/"
        noindex={siteConfig.launch.preview}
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
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy text-brand"><Icon size={24} /></span>
                <div><p className="font-display font-bold leading-tight text-navy">{t.title}</p><p className="text-sm text-muted">{t.text}</p></div>
              </div>
            )
          })}
        </div>
      </section>

      <Marquee items={locations.map((l) => l.name)} />

      {/* Statement */}
      <section className="section" aria-label="Our approach">
        <div className="container-x max-w-5xl text-center">
          <span className="eyebrow">Our approach</span>
          <StatementText className="font-display text-3xl font-bold leading-snug tracking-tight sm:text-4xl lg:text-5xl" text="We help every learner build the skills, judgement and confidence to drive safely for life, one calm, well-planned lesson at a time, from your very first session to test day." />
        </div>
      </section>

      {/* E. About */}
      <section className="pb-16 sm:pb-20">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <ParallaxImage src="/images/DrivingSchool1.jpg" alt="Instructor and learner during a driving lesson, with the instructor taking notes" pos="50% 45%" className="aspect-[4/4.3] rounded-3xl shadow-card" />
          <Reveal delay={0.1}>
            <span className="eyebrow">About HOP</span>
            <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl"><SplitText text="More Than Driving Lessons. Building Confident Drivers." highlight="Building Confident Drivers." highlightClass="mark-yellow" /></h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">HOP Driving School helps learners of every background become safe, confident and independent drivers — with lessons shaped around how you learn best.</p>
            <ul className="mt-6 space-y-3">
              {['A commitment to safe driving', 'Professional, patient instruction', 'Lessons shaped around individual learning needs', 'Building real confidence, not just test technique', 'Preparing you for real-world driving'].map((t) => (
                <li key={t} className="flex gap-3"><CheckCircle2 className="mt-0.5 shrink-0 text-navy" size={20} /><span>{t}</span></li>
              ))}
            </ul>
            <Button to="/about" className="mt-8">Read More <ArrowRight size={16} /></Button>
          </Reveal>
        </div>
      </section>

      {/* F. Popular courses */}
      <section className="section bg-mist" aria-labelledby="courses-h">
        <div className="container-x">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Our Driving Courses" title="Our Popular Driving Courses" text="Two of our most popular ways to learn. Prefer something different? See every course and rate." />
            <Button to="/courses" variant="outline" className="mb-10">View all courses <ArrowRight size={16} /></Button>
          </div>
          <h2 id="courses-h" className="sr-only">Popular driving courses</h2>
          <Stagger className="grid gap-6 lg:grid-cols-2">
            {featured.map((c, i) => <StaggerItem key={c.slug}><FeaturedCourseCard course={c} tone={i === 0 ? 'yellow' : 'grey'} /></StaggerItem>)}
          </Stagger>
        </div>
      </section>

      {/* G. Why */}
      <section className="relative bg-brand" aria-labelledby="why-h">
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-x-0 top-0 block h-12 w-full text-white sm:h-20"><path fill="currentColor" d="M0 0h1440v36c-180 54-360 54-540 18S540 0 360 18 90 78 0 36z" /></svg>
        <div className="container-x relative pb-16 pt-24 sm:pb-20 sm:pt-32">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Reveal className="mb-10 max-w-2xl">
              <span className="eyebrow">Why HOP</span>
              <h2 id="why-h" className="text-3xl font-extrabold leading-tight sm:text-4xl"><SplitText text="Why Learners Choose HOP Driving School" /></h2>
            </Reveal>
            <Button to="/contact#booking" variant="dark" className="mb-10">Request a Lesson <ArrowRight size={16} /></Button>
          </div>
          <Stagger className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {why.map(({ Icon, t, d }) => (
              <StaggerItem key={t}>
                <div className="group flex items-start gap-4">
                  <span className="grid size-16 shrink-0 place-items-center rounded-full bg-white text-navy shadow-card transition duration-300 group-hover:scale-110 group-hover:bg-navy group-hover:text-brand"><Icon size={28} /></span>
                  <div>
                    <h3 className="text-lg font-extrabold">{t}</h3>
                    <p className="mt-1.5 text-[0.95rem] leading-relaxed text-navy/80">{d}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* H. How it works */}
      <section className="on-dark section bg-navy text-white">
        <div className="container-x">
          <SectionHeading light eyebrow="How it works" title="Three simple steps to get started" />
          <ScrubBar className="mb-6 hidden md:block" />
          <ol className="grid gap-5 md:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.12}>
                <li className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-7 transition duration-300 hover:-translate-y-1 hover:bg-white/10">
                  <motion.span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left bg-brand" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.3 + i * 0.3, ease: 'easeOut' }} />
                  <span className="font-display text-6xl font-extrabold text-brand">{s.n}</span>
                  <h3 className="mt-4 text-xl font-bold !text-white">{s.t}</h3>
                  <p className="mt-2 text-white/70">{s.d}</p>
                </li>
              </Reveal>
            ))}
          </ol>
          <div className="mt-10"><Button to="/contact#booking" size="lg">Start Learning Today <ArrowRight size={18} /></Button></div>
        </div>
      </section>

      {/* I. Instructors */}
      <section className="on-dark section bg-navy text-white">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading light eyebrow="Our team" title="Meet Our Professional Instructors" text="Placeholder profiles are shown until HOP supplies verified names, photographs and qualifications." />
            <Button to="/instructors" variant="white" className="mb-10">Meet Our Team <ArrowRight size={16} /></Button>
          </div>
          <Stagger className="grid gap-6 md:grid-cols-3">{instructors.map((i, k) => <StaggerItem key={i.slug + k}><InstructorCard i={i} dark /></StaggerItem>)}</Stagger>
        </div>
      </section>

      {/* J. Testimonials */}
      <section className="section bg-mist">
        <div className="container-x">
          <SectionHeading eyebrow="Reviews" title="What our learners say" text={siteConfig.reviews.useSamples ? 'These are clearly labelled sample layouts — genuine HOP reviews will replace them.' : undefined} />
          <Stagger className="grid gap-6 md:grid-cols-3">{testimonials.map((t, i) => <StaggerItem key={i}><TestimonialCard t={t} /></StaggerItem>)}</Stagger>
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
            <img src="/images/DrivingSchool3-cropped.jpg" alt="Car driving through a cone course on a training ground" loading="lazy" className="h-full min-h-60 w-full object-cover transition duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/85 to-navy/10" />
            <div className="absolute bottom-0 p-7 text-white">
              <h2 className="text-2xl font-extrabold !text-white sm:text-3xl">Driving lesson gallery</h2>
              <Link to="/gallery" className="mt-3 inline-flex items-center gap-2 font-bold text-sky hover:underline">View gallery <ArrowRight size={16} /></Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* M. Areas */}
      <section className="section bg-mist">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Areas we cover" title="Learn close to home" text="We teach across these South London postcode districts. Not sure if we cover you? Just ask." />
            <Button to="/areas-covered" variant="outline" className="mb-10">All areas <ArrowRight size={16} /></Button>
          </div>
          <Stagger gap={0.04} className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {areas.map((a) => (
              <StaggerItem key={a.slug}>
                <Link to={`/areas-covered/${a.slug}`} className="group flex h-full flex-col items-center rounded-2xl border border-line bg-white p-4 text-center transition duration-300 hover:-translate-y-1 hover:border-navy hover:bg-brand hover:shadow-lift">
                  <MapPin size={18} className="text-muted transition group-hover:text-navy" />
                  <span className="mt-1.5 font-display text-2xl font-extrabold text-navy">{a.name}</span>
                  <span className="text-xs font-semibold text-muted group-hover:text-navy">{a.area}</span>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* N. Blog */}
      <section className="section">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Latest from the blog" title="Tips, guides and test advice" />
            <Button to="/blog" variant="outline" className="mb-10">All articles</Button>
          </div>
          <Stagger className="grid gap-6 md:grid-cols-3">{posts.slice(0, 3).map((p) => <StaggerItem key={p.slug}><BlogCard post={p} /></StaggerItem>)}</Stagger>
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
