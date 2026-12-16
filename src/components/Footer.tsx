import { Link } from 'react-router-dom'
import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react'
import { Facebook, Instagram, Youtube } from './BrandIcons'
import Logo from './Logo'
import { Stagger, StaggerItem } from './Stagger'
import { hasAddress, hasEmail, hasPhone, siteConfig, telHref } from '../config/siteConfig'
import { courses } from '../data/courses'
import { locations } from '../data/locations'

const nav = [['/', 'Home'], ['/about', 'About Us'], ['/courses', 'Lessons & Courses'], ['/areas-covered', 'Areas Covered'], ['/instructors', 'Instructors'], ['/success-stories', 'Success Stories'], ['/gallery', 'Gallery'], ['/blog', 'Blog'], ['/faq', 'FAQ'], ['/contact', 'Contact']]
/** Official GOV.UK resources for learner drivers (all verified to resolve). */
const helpful = [
  ['https://www.gov.uk/book-theory-test', 'Book your theory test'],
  ['https://www.gov.uk/book-driving-test', 'Book your practical test'],
  ['https://www.gov.uk/guidance/the-highway-code/traffic-signs', 'Traffic signs'],
  ['https://www.gov.uk/apply-first-provisional-driving-licence', 'Apply for a provisional licence'],
  ['https://www.gov.uk/guidance/the-highway-code', 'The Highway Code'],
  ['https://www.gov.uk/driving-test/what-to-take', 'What to take to your test'],
]
const h = 'mb-4 font-display text-sm font-bold uppercase tracking-wider text-white'
const l = 'text-sm text-white/70 transition hover:text-white'

export default function Footer() {
  const { social, contact, address } = siteConfig
  const socials = [
    { url: social.facebook, Icon: Facebook, label: 'Facebook' },
    { url: social.instagram, Icon: Instagram, label: 'Instagram' },
    { url: social.youtube, Icon: Youtube, label: 'YouTube' },
  ].filter((s) => s.url)
  const areas = locations.filter((x) => x.confirmed)

  return (
    <footer className="bg-navy text-white">
      <Stagger className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-6">
        <StaggerItem className="lg:col-span-2">
          <Link to="/"><Logo light /></Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">{siteConfig.description} {siteConfig.tagline}</p>
          {socials.length > 0 && (
            <div className="mt-5 flex gap-2">
              {socials.map(({ url, Icon, label }) => (
                <a key={label} href={url} target="_blank" rel="noopener noreferrer" aria-label={`HOP on ${label}`} className="rounded-lg bg-white/10 p-2.5 transition hover:bg-brand"><Icon size={18} /></a>
              ))}
            </div>
          )}
        </StaggerItem>
        <StaggerItem>
          <h2 className={h}>Explore</h2>
          <ul className="space-y-2.5">{nav.map(([to, t]) => <li key={to}><Link to={to} className={l}>{t}</Link></li>)}</ul>
        </StaggerItem>
        <StaggerItem>
          <h2 className={h}>Courses</h2>
          <ul className="space-y-2.5">{courses.slice(0, 7).map((c) => <li key={c.slug}><Link to={`/courses/${c.slug}`} className={l}>{c.title}</Link></li>)}</ul>
        </StaggerItem>
        <StaggerItem>
          <h2 className={h}>Helpful links</h2>
          <ul className="space-y-2.5">
            {helpful.map(([href, t]) => (
              <li key={href}><a href={href} target="_blank" rel="noopener noreferrer" className={l}>{t}<ExternalLink size={12} className="-mt-0.5 ml-1.5 inline opacity-60" aria-label="(opens GOV.UK in a new tab)" /></a></li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-white/45">Official GOV.UK pages</p>
        </StaggerItem>
        <StaggerItem>
          <h2 className={h}>Get in touch</h2>
          <ul className="space-y-3 text-sm text-white/70">
            {hasPhone() && <li className="flex gap-2"><Phone size={16} className="mt-0.5 shrink-0" /><a href={telHref()} className="hover:text-white">{contact.phone}</a></li>}
            {hasEmail() && <li className="flex gap-2"><Mail size={16} className="mt-0.5 shrink-0" /><a href={`mailto:${contact.email}`} className="hover:text-white">{contact.email}</a></li>}
            {hasAddress() && <li className="flex gap-2"><MapPin size={16} className="mt-0.5 shrink-0" /><span>{address.street}, {address.town} {address.postcode}</span></li>}
            {!hasPhone() && !hasEmail() && <li>Use our <Link to="/contact#booking" className="underline hover:text-white">enquiry form</Link> to get in touch.</li>}
          </ul>
          <h2 className={`${h} mt-7`}>Areas</h2>
          <ul className="flex flex-wrap gap-x-3 gap-y-1.5">
            {areas.length ? areas.map((a) => <li key={a.slug}><Link to={`/areas-covered/${a.slug}`} className={l}>{a.name}</Link></li>) : <li><Link to="/areas-covered" className={l}>See areas we cover</Link></li>}
          </ul>
        </StaggerItem>
      </Stagger>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-5 text-sm text-white/60 sm:flex-row">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <div className="flex gap-5">
            <Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link to="/terms-and-conditions" className="hover:text-white">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
