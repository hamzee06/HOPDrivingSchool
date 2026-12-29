import { Link } from 'react-router-dom'
import { CalendarCheck, Car, CheckCircle2, HeartHandshake, ShieldCheck, UserCheck, Wallet } from 'lucide-react'
import Seo from '../utils/Seo'
import Hero from '../components/Hero'
import Marquee from '../components/Marquee'
import { Stagger, StaggerItem } from '../components/Stagger'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import { SectionHeading } from '../components/Section'
import TestimonialCard from '../components/TestimonialCard'
import BlogCard from '../components/BlogCard'
import { siteConfig } from '../config/siteConfig'
import { testimonials } from '../data/testimonials'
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

const cfg = siteConfig.courses
const pr = (slug: string) => cfg[slug]?.price ?? ''
const priceCards = [
  { title: 'Automatic & Manual Lessons', price: `From ${pr('automatic-driving-lessons-weekday')}`, unit: '/ 2 hrs', text: 'Structured 2-hour sessions designed for maximum road time and steady skill building.', rows: [['Weekday Rate (2 Hours)', pr('automatic-driving-lessons-weekday')], ['Evening Rate (2 Hours)', pr('automatic-driving-lessons-evening')], ['Weekend Rate (2 Hours)', pr('automatic-driving-lessons-weekend')]], cta: 'Book Standard Lesson', slug: 'automatic-driving-lessons-weekday' },
  { title: '10 Hours Block Lesson', price: `From ${pr('block-booking-weekday')}`, unit: '/ 10 hrs', text: 'Maximise your learning and save with our discounted 10-hour block packages.', rows: [['Weekday Rate (10 Hours)', pr('block-booking-weekday')], ['Evening Rate (10 Hours)', pr('block-booking-evening')], ['Weekend Rate (10 Hours)', pr('block-booking-weekend')]], cta: 'Book 10-Hour Block', slug: 'block-booking-weekday', popular: true },
  { title: 'Practical Test Day Package', price: pr('driving-test-car-hire'), unit: '/ test day', text: 'Use our dual-control Mercedes for your practical driving test, including a warm-up lesson beforehand.', rows: [['Pre-Test Warm-Up Lesson', '1 Hour Included'], ['Test Centre Car Hire', 'Included'], ['Drop-off Home Afterwards', 'Included']], cta: 'Book Test Car', slug: 'driving-test-car-hire' },
  { title: 'Intensive Driving Course', price: '£45', unit: '/ hr (25 hrs)', text: 'Want to pass quickly? Learn in focused daily sessions to reach DVSA test standard in weeks.', rows: [['Course Duration', '25 Hours'], ['Hourly Rate', '£45 / hr'], ['Total Course Fee', '£1,125']], cta: 'Book Intensive Course', slug: 'intensive-driving-courses' },
  { title: 'Pass Plus Course', price: pr('pass-plus'), unit: '/ 6 hrs', text: 'Post-test training covering motorways, night driving, dual carriageways, and all-weather skills.', rows: [['Course Duration', '6 Hours'], ['Motorway & Night Driving', 'Included'], ['Insurance Discount Eligible', 'Yes']], cta: 'Book Pass Plus', slug: 'pass-plus' },
]

export default function Home() {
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
      <Marquee items={locations.map((l) => l.name)} />

      {/* E. About */}
      <section className="py-16 sm:py-20">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow !text-blue">About HOP Driving School</span>
            <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">Modern Cars, Calm Instructors, Proven Passes</h2>
            <p className="mt-4 leading-relaxed text-muted">At <strong className="text-navy">HOP Driving School</strong>, we make learning to drive enjoyable and stress-free. Whether you are a complete beginner or nervous behind the wheel, our patient instructors tailor every lesson to your pace.</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {['Dual-Control Modern Mercedes', 'Parallel & Bay Parking', 'Full DVSA Mock Tests', 'Show Me, Tell Me Prep', 'Weekday & Weekend Slots', 'Door-to-Door Pickup'].map((t) => (
                <li key={t} className="flex gap-3 font-medium text-navy"><CheckCircle2 className="mt-0.5 shrink-0 text-brand-600" size={20} /><span>{t}</span></li>
              ))}
            </ul>
            <Button to="/contact#booking" className="mt-8">Start Your Driving Journey</Button>
          </Reveal>
          <Reveal delay={0.1} className="overflow-hidden rounded-2xl border-l-4 border-blue bg-mist shadow-card">
            <img src="/images/DrivingSchool2.jpg" alt="View from inside a car during a driving lesson, with a route notebook" loading="lazy" className="h-64 w-full object-cover" style={{ objectPosition: '50% 62%' }} />
            <div className="p-6">
              <h3 className="text-xl font-extrabold">Why Learners Choose HOP</h3>
              <p className="mt-2 leading-relaxed text-muted">“Our mission is simple: build real-world confidence so you don’t just pass your practical test — you become a safe, independent driver for life.”</p>
              {siteConfig.aboutStats.length > 0 && (
                <div className="mt-5 grid grid-cols-2 gap-4">
                  {siteConfig.aboutStats.map((s) => <div key={s.label} className="rounded-xl bg-white p-4 text-center shadow-card"><p className="font-display text-2xl font-extrabold text-blue">{s.value}</p><p className="text-sm text-muted">{s.label}</p></div>)}
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* F. Courses & prices */}
      <section className="section bg-gradient-to-b from-mist to-white" aria-labelledby="courses-h">
        <div className="container-x">
          <SectionHeading center eyebrow="All Courses & Prices" blue title="Popular Driving Courses in South East London" text="Transparent hourly rates, discounted 10-hour blocks, test-day car hire, intensive courses, and Pass Plus." />
          <h2 id="courses-h" className="sr-only">Courses and prices</h2>
          <Stagger className="grid gap-5 sm:grid-cols-2 xl:grid-cols-5">
            {priceCards.map((c) => (
              <StaggerItem key={c.title}>
                <article className={`relative flex h-full flex-col rounded-2xl bg-white p-5 shadow-card ${c.popular ? 'ring-2 ring-brand' : 'border border-line'}`}>
                  {c.popular && <span className="absolute -top-3 right-5 rounded-full bg-cta px-3 py-1 text-[0.7rem] font-extrabold uppercase text-white">Most Popular</span>}
                  <h3 className="text-lg font-extrabold">{c.title}</h3>
                  <p className="mt-3 font-display text-3xl font-extrabold text-blue">{c.price} <span className="text-xs font-semibold text-muted">{c.unit}</span></p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{c.text}</p>
                  <dl className="mt-4 flex-1 divide-y divide-line border-t border-line text-sm">
                    {c.rows.map(([k, v]) => <div key={k} className="flex justify-between gap-3 py-2"><dt className="text-xs text-ink">{k}</dt><dd className="shrink-0 whitespace-nowrap font-bold text-cta">{v}</dd></div>)}
                  </dl>
                  <Button to={`/contact?course=${c.slug}#booking`} className="mt-5 w-full !rounded-full">{c.cta}</Button>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
          <div className="mt-8 text-center"><Button to="/courses" variant="outline">See All Courses</Button></div>
        </div>
      </section>

      {/* G. Why */}
      <section className="on-dark section bg-royal text-white" aria-labelledby="why-h">
        <div className="container-x">
          <SectionHeading center light eyebrow="Why Choose Us" title="Why Learners Choose HOP Driving School" />
          <h2 id="why-h" className="sr-only">Why choose HOP</h2>
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {why.map(({ t, d }) => (
              <StaggerItem key={t}>
                <div className="flex h-full items-start gap-3 rounded-lg bg-white p-5 text-navy">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-brand-600" size={22} />
                  <div>
                    <h3 className="text-base font-extrabold">{t}</h3>
                    <p className="mt-1 text-[0.93rem] leading-relaxed text-muted">{d}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* J. Testimonials */}
      <section className="section bg-mist">
        <div className="container-x">
          <SectionHeading center eyebrow="Reviews" title="What our learners say" text={siteConfig.reviews.useSamples ? 'These are clearly labelled sample layouts — genuine HOP reviews will replace them.' : undefined} />
          <Stagger className="grid gap-6 md:grid-cols-3">{testimonials.map((t, i) => <StaggerItem key={i}><TestimonialCard t={t} /></StaggerItem>)}</Stagger>
          {siteConfig.reviews.googleReviewsUrl && <div className="mt-8 text-center"><Button href={siteConfig.reviews.googleReviewsUrl} external>Read our Google reviews</Button></div>}
        </div>
      </section>

      {/* K. Success stories & gallery */}
      <section className="on-dark section bg-royal text-white">
        <div className="container-x">
          <SectionHeading center light eyebrow="Success Stories" title="Our Driving Lesson Gallery" />
          <Stagger className="grid gap-4 sm:grid-cols-3">
            {[['/images/DrivingSchool1.jpg', '50% 40%', 'Instructor and learner reviewing notes during a lesson'], ['/images/DrivingSchool2.jpg', '50% 60%', 'View from the driver seat during a lesson'], ['/images/DrivingSchool3-cropped.jpg', '50% 50%', 'Car on a cone training course']].map(([src, pos, alt]) => (
              <StaggerItem key={src}><Link to="/gallery" className="block overflow-hidden rounded-xl border-2 border-white/20"><img src={src} alt={alt} loading="lazy" style={{ objectPosition: pos }} className="aspect-[4/3] w-full object-cover transition duration-500 hover:scale-105" /></Link></StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* N. Blog */}
      <section className="section">
        <div className="container-x">
          <SectionHeading center eyebrow="Our Blogs" title="Latest Blogs & Articles" />
          <Stagger className="grid gap-6 md:grid-cols-3">{posts.slice(0, 3).map((p) => <StaggerItem key={p.slug}><BlogCard post={p} /></StaggerItem>)}</Stagger>
        </div>
      </section>
    </>
  )
}
