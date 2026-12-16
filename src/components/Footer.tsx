import { Link } from 'react-router-dom'
import { Mail, Phone } from 'lucide-react'
import { Facebook, Instagram, Youtube } from './BrandIcons'
import Logo from './Logo'
import { hasEmail, hasPhone, siteConfig, telHref } from '../config/siteConfig'

/** Official GOV.UK resources for learner drivers (all verified to resolve). */
const helpful = [
  ['https://www.gov.uk/book-theory-test', 'Book Theory Test'],
  ['https://www.gov.uk/book-driving-test', 'Book Practical Test'],
  ['https://assets.publishing.service.gov.uk/media/656ef4271104cf0013fa74ef/know-your-traffic-signs-dft.pdf', 'Traffic Signs'],
  ['https://www.gov.uk/apply-first-provisional-driving-licence', 'Apply For Provisional License'],
]
const quick = [['/', 'Home'], ['/about', 'About Us'], ['/courses', 'Courses'], ['/areas-covered', "Area's Covered"], ['/blog', 'Blog'], ['/contact', 'Contact']]
const h = 'mb-3 border-b-2 border-brand pb-1 font-display text-sm font-bold uppercase tracking-wide text-white inline-block'
const l = 'text-sm text-white/70 transition hover:text-brand'

export default function Footer() {
  const { social, contact } = siteConfig
  const socials = [
    { url: social.facebook, Icon: Facebook, label: 'Facebook' },
    { url: social.instagram, Icon: Instagram, label: 'Instagram' },
    { url: social.youtube, Icon: Youtube, label: 'YouTube' },
  ].filter((s) => s.url)

  return (
    <footer className="bg-navy text-white">
      <div className="container-x grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/"><Logo light /></Link>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/70">{siteConfig.description}</p>
          {socials.length > 0 && (
            <div className="mt-4 flex gap-2">
              {socials.map(({ url, Icon, label }) => (
                <a key={label} href={url} target="_blank" rel="noopener noreferrer" aria-label={`HOP on ${label}`} className="rounded-full bg-white/10 p-2 transition hover:bg-brand hover:text-navy"><Icon size={15} /></a>
              ))}
            </div>
          )}
        </div>
        <div>
          <h2 className={h}>Helpful Links</h2>
          <ul className="space-y-2">{helpful.map(([href, t]) => <li key={href}><a href={href} target="_blank" rel="noopener noreferrer" className={l}>{t}</a></li>)}</ul>
        </div>
        <div>
          <h2 className={h}>Quick Links</h2>
          <ul className="space-y-2">{quick.map(([to, t]) => <li key={to}><Link to={to} className={l}>{t}</Link></li>)}</ul>
        </div>
        <div>
          <h2 className={h}>Get In Touch</h2>
          <ul className="space-y-2 text-sm text-white/70">
            {hasEmail() && <li className="flex gap-2"><Mail size={15} className="mt-0.5 shrink-0" /><a href={`mailto:${contact.email}`} className="hover:text-brand">{contact.email}</a></li>}
            {hasPhone() && <li className="flex gap-2"><Phone size={15} className="mt-0.5 shrink-0" /><a href={telHref()} className="hover:text-brand">{contact.phone}</a></li>}
            {!hasPhone() && !hasEmail() && <li>Use our <Link to="/contact#booking" className="underline hover:text-brand">enquiry form</Link> to get in touch.</li>}
          </ul>
        </div>
      </div>
      <div className="bg-brand text-navy">
        <p className="container-x py-3 text-center text-xs font-semibold">
          © {new Date().getFullYear()} {siteConfig.name}. Use of this site constitutes acceptance of our <Link to="/terms-and-conditions" className="underline">Terms &amp; Conditions</Link> and <Link to="/privacy-policy" className="underline">Privacy Policy</Link>.
        </p>
      </div>
    </footer>
  )
}
