import { Link } from 'react-router-dom'
import { CalendarCheck, Car, CheckCircle2, HeartHandshake, ShieldCheck, UserCheck, Wallet } from 'lucide-react'
import Seo from '../utils/Seo'
import Hero from '../components/Hero'
import Marquee from '../components/Marquee'
import SplitText from '../components/SplitText'
import ParallaxImage from '../components/ParallaxImage'
import { Stagger, StaggerItem } from '../components/Stagger'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import { SectionHeading } from '../components/Section'
import FeaturedCourseCard from '../components/FeaturedCourseCard'
import TestimonialCard from '../components/TestimonialCard'
import BlogCard from '../components/BlogCard'
import { siteConfig } from '../config/siteConfig'
import { courses } from '../data/courses'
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

export default function Home() {
  const featured = courses.filter((c) => c.popular).slice(0, 2)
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
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <ParallaxImage src="/images/DrivingSchool1.jpg" alt="Instructor and learner during a driving lesson, with the instructor taking notes" pos="50% 45%" className="aspect-[4/4.3] rounded-lg shadow-card" />
          <Reveal delay={0.1}>
            <span className="eyebrow">About HOP</span>
            <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl"><SplitText text="More Than Driving Lessons. Building Confident Drivers." highlight="Building Confident Drivers." highlightClass="mark-yellow" /></h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">HOP Driving School helps learners of every background become safe, confident and independent drivers — with lessons shaped around how you learn best.</p>
            <ul className="mt-6 space-y-3">
              {['A commitment to safe driving', 'Professional, patient instruction', 'Lessons shaped around individual learning needs', 'Building real confidence, not just test technique', 'Preparing you for real-world driving'].map((t) => (
                <li key={t} className="flex gap-3"><CheckCircle2 className="mt-0.5 shrink-0 text-navy" size={20} /><span>{t}</span></li>
              ))}
            </ul>
            <Button to="/about" className="mt-8">Read More →</Button>
          </Reveal>
        </div>
      </section>

      {/* F. Popular courses */}
      <section className="section bg-mist" aria-labelledby="courses-h">
        <div className="container-x">
          <SectionHeading center eyebrow="Our Trending Courses" title="Our Popular Driving Courses" />
          <h2 id="courses-h" className="sr-only">Popular driving courses</h2>
          <Stagger className="grid gap-6 lg:grid-cols-2">
            {featured.map((c) => <StaggerItem key={c.slug}><FeaturedCourseCard course={c} /></StaggerItem>)}
          </Stagger>
          <div className="mt-8 text-center"><Button to="/courses">Explore Services →</Button></div>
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
