import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import Seo from '../utils/Seo'
import Button from '../components/Button'
import Reveal from '../components/Reveal'
import { Stagger, StaggerItem } from '../components/Stagger'
import { PageHero } from '../components/Section'
import BookingForm from '../components/BookingForm'
import { hasAddress, hasEmail, hasPhone, hasWhatsApp, siteConfig, telHref, whatsappHref } from '../config/siteConfig'
import { locations } from '../data/locations'
import { localBusinessSchema } from '../utils/schema'

export default function Contact() {
  const { contact, address, openingHours, social } = siteConfig
  const socials = Object.entries(social).filter(([, u]) => u)
  const card = 'card flex gap-4 p-5'
  const ic = 'grid size-11 shrink-0 place-items-center rounded-xl bg-navy text-brand'
  const pending = <span className="text-muted">To be added</span>
  return (
    <>
      <Seo title="Contact Us & Request a Lesson" description="Request a driving lesson or get in touch with HOP Driving School. We’ll reply to confirm availability." path="/contact" jsonLd={localBusinessSchema()} />
      <PageHero eyebrow="Contact" title="Request a lesson or ask us anything" text="Tell us a little about you and we’ll get back to you to arrange the best lessons." crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />
      <section className="section">
        <div className="container-x grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <Reveal><div id="booking"><h2 className="mb-5 text-2xl font-extrabold">Lesson enquiry</h2><BookingForm /></div></Reveal>
          <Stagger className="space-y-4">
            <h2 className="mb-1 text-2xl font-extrabold">Contact details</h2>
            <StaggerItem><div className={card}><span className={ic}><Phone size={20} /></span><div><p className="font-bold">Phone</p>{hasPhone() ? <a className="text-navy hover:underline" href={telHref()}>{contact.phone}</a> : pending}</div></div></StaggerItem>
            <StaggerItem><div className={card}><span className={ic}><Mail size={20} /></span><div><p className="font-bold">Email</p>{hasEmail() ? <a className="break-all text-navy hover:underline" href={`mailto:${contact.email}`}>{contact.email}</a> : pending}</div></div></StaggerItem>
            <StaggerItem><div className={card}><span className={ic}><MessageCircle size={20} /></span><div><p className="font-bold">WhatsApp</p>{hasWhatsApp() ? <Button href={whatsappHref()} external size="sm" className="mt-1">Chat on WhatsApp</Button> : pending}</div></div></StaggerItem>
            <StaggerItem><div className={card}><span className={ic}><Clock size={20} /></span><div><p className="font-bold">Opening hours</p>{openingHours.hours.length ? <ul className="text-sm text-muted">{openingHours.hours.map((h) => <li key={h.days}>{h.days}: {h.time}</li>)}</ul> : pending}<p className="mt-1 text-sm text-muted">{openingHours.note}</p></div></div></StaggerItem>
            <StaggerItem><div className={card}><span className={ic}><MapPin size={20} /></span><div><p className="font-bold">Service locations</p><p className="text-sm text-muted">{locations.some((l) => l.confirmed) ? locations.filter((l) => l.confirmed).map((l) => l.name).join(', ') : 'To be confirmed'} · <Link to="/areas-covered" className="font-semibold text-navy hover:underline">See areas</Link></p>{hasAddress() && <p className="mt-1 text-sm text-muted">{address.street}, {address.town} {address.postcode}</p>}</div></div></StaggerItem>
            {socials.length > 0 && <div className="flex flex-wrap gap-2">{socials.map(([k, u]) => <a key={k} href={u} target="_blank" rel="noopener noreferrer" className="rounded-full border border-line px-4 py-2 text-sm font-semibold capitalize hover:border-navy hover:underline underline-offset-4">{k}</a>)}</div>}
          </Stagger>
        </div>
      </section>
      {hasAddress() && address.mapEmbedUrl && (
        <section className="pb-16"><div className="container-x"><iframe title="HOP Driving School location map" src={address.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-96 w-full rounded-2xl border border-line" /></div></section>
      )}
    </>
  )
}
