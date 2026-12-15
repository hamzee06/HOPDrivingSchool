import { canonical, hasAddress, hasEmail, hasPhone, siteConfig } from '../config/siteConfig'
import { courses, type Course } from '../data/courses'
import { locations } from '../data/locations'

/** Builds LocalBusiness JSON-LD from verified config only — unset fields are omitted, never invented. */
export function localBusinessSchema() {
  const { address, contact, social, openingHours, reviews } = siteConfig
  const obj: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${siteConfig.url}/#business`,
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    image: `${siteConfig.url}${siteConfig.ogImage}`,
    slogan: siteConfig.tagline,
  }
  if (hasPhone()) obj.telephone = contact.phone
  if (hasEmail()) obj.email = contact.email
  if (hasAddress()) {
    obj.address = {
      '@type': 'PostalAddress',
      streetAddress: address.street,
      addressLocality: address.town || undefined,
      postalCode: address.postcode,
      addressCountry: address.country,
    }
  }
  const sameAs = Object.values(social).filter(Boolean)
  if (sameAs.length) obj.sameAs = sameAs
  const areas = locations.filter((l) => l.confirmed).map((l) => ({ '@type': 'Place', name: `${l.name} ${l.area}` }))
  if (areas.length) obj.areaServed = areas
  if (openingHours.hours.length) {
    obj.openingHours = openingHours.hours.map((h) => `${h.days} ${h.time}`)
  }
  if (reviews.googleReviewsUrl) obj.hasMap = reviews.googleReviewsUrl
  return obj
}

export function courseSchema(c: Course) {
  if (!c.offered) return undefined
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: c.title,
    description: c.short,
    url: canonical(`/courses/${c.slug}`),
    provider: { '@type': 'LocalBusiness', name: siteConfig.name, url: siteConfig.url },
  }
}

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: canonical(it.path) })),
})

export const faqSchema = (items: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
})

export const confirmedCourses = () => courses.filter((c) => c.offered)
