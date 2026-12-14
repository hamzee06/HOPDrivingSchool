/**
 * HOP DRIVING SCHOOL — CENTRAL CONFIGURATION
 * ------------------------------------------------------------------
 * Every business detail on the website comes from this file.
 * Anything left as '' (empty) is "not yet supplied by the client" and is
 * hidden from the UI and from structured data — nothing is invented.
 * Replace values once the client has verified them.
 */

export interface CourseSetting {
  /** true = the client has confirmed HOP offers this service */
  offered: boolean
  /** Display price, e.g. '£40 per hour'. Empty = shows "Price on request". */
  price: string
  /** Display duration, e.g. '1 hour'. Empty = shows "Duration on request". */
  duration: string
}

export const siteConfig = {
  name: 'HOP Driving School',
  shortName: 'HOP',
  tagline: 'Your Journey. Your Confidence. Your Licence.',
  description:
    'Professional, learner-focused driving lessons and driving test preparation from HOP Driving School.',
  /** Production URL, no trailing slash. Used for canonical URLs, sitemap and Open Graph. */
  url: 'https://www.example.co.uk',
  locale: 'en_GB',

  /** Staged launch preview: keeps the site out of search engines. Set to false when the full site goes live. */
  launch: { preview: true },
  logo: '/favicon.svg',
  ogImage: '/images/hero-driver.jpg',

  /** Slim bar above the navbar. Set `enabled: false` to hide. */
  announcement: {
    enabled: true,
    text: 'Start your driving journey with HOP Driving School.',
    linkLabel: 'Request a lesson',
    linkTo: '/contact#booking',
  },

  contact: {
    phone: '', // e.g. '+44 7000 000000' — display format
    whatsapp: '', // digits only with country code, e.g. '447000000000'
    whatsappMessage: "Hi HOP Driving School, I'd like to find out about driving lessons.",
    email: '', // e.g. 'hello@yourdomain.co.uk'
  },

  address: {
    // Leave empty until confirmed. Maps embed and structured data only appear when street + postcode are set.
    street: '',
    town: '',
    postcode: '',
    country: 'GB',
    mapEmbedUrl: '', // Google Maps "Embed a map" src URL
  },

  /** Opening hours. Leave `hours` empty until confirmed. */
  openingHours: {
    note: 'Lesson times are arranged individually with your instructor.',
    hours: [] as { days: string; time: string }[], // e.g. { days: 'Mon–Fri', time: '09:00–18:00' }
  },

  social: {
    facebook: '',
    instagram: '',
    tiktok: '',
    youtube: '',
    x: '',
  },

  /** Trust strip — descriptive only; add verified numbers (e.g. years of experience) here later. */
  trust: [
    { icon: 'badge', title: 'Experienced Instructors', text: 'Patient, professional tuition' },
    { icon: 'target', title: 'Personalised Learning', text: 'Lessons built around you' },
    { icon: 'clock', title: 'Flexible Lesson Times', text: 'Where availability allows' },
    { icon: 'flag', title: 'Test Preparation', text: 'Confidence for test day' },
  ],

  /** Client-verified qualification lines shown across the site (e.g. 'DVSA Approved Driving Instructor'). Empty = nothing claimed. */
  verifiedAccreditations: [] as string[],

  /** Reviews integration — set when genuine reviews exist. */
  reviews: {
    googleReviewsUrl: '', // link to the Google Business reviews page
    googlePlaceId: '',
    useSamples: true, // shows clearly-labelled sample reviews until real ones are supplied
  },

  booking: {
    /** Serverless endpoint that receives enquiries (see api/enquiry.ts and README). */
    endpoint: (import.meta.env.VITE_ENQUIRY_ENDPOINT as string | undefined) ?? '',
    /** Cloudflare Turnstile public site key (optional). Secret key stays server-side. */
    turnstileSiteKey: (import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined) ?? '',
  },

  /** Cities / towns served. Add `confirmed: true` per location in src/data/locations.ts. */

  /** Per-course confirmation, pricing and duration. Keys are course slugs from src/data/courses.ts. */
  courses: {
    'automatic-driving-lessons': { offered: false, price: '', duration: '' },
    'manual-driving-lessons': { offered: false, price: '', duration: '' },
    'weekday-driving-lessons': { offered: false, price: '', duration: '' },
    'evening-driving-lessons': { offered: false, price: '', duration: '' },
    'weekend-driving-lessons': { offered: false, price: '', duration: '' },
    'block-booking': { offered: false, price: '', duration: '' },
    'intensive-driving-courses': { offered: false, price: '', duration: '' },
    'practical-test-preparation': { offered: false, price: '', duration: '' },
    'driving-test-car-hire': { offered: false, price: '', duration: '' },
    'pass-plus': { offered: false, price: '', duration: '' },
  } as Record<string, CourseSetting>,
}

export type SiteConfig = typeof siteConfig

export const hasPhone = () => siteConfig.contact.phone.trim() !== ''
export const hasEmail = () => siteConfig.contact.email.trim() !== ''
export const hasWhatsApp = () => siteConfig.contact.whatsapp.trim() !== ''
export const hasAddress = () => siteConfig.address.street.trim() !== '' && siteConfig.address.postcode.trim() !== ''
export const telHref = () => `tel:${siteConfig.contact.phone.replace(/[^\d+]/g, '')}`
export const whatsappHref = (msg = siteConfig.contact.whatsappMessage) =>
  `https://wa.me/${siteConfig.contact.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`
export const canonical = (path: string) => `${siteConfig.url}${path === '/' ? '' : path}`
