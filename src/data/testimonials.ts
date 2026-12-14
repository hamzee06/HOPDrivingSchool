/**
 * SAMPLE REVIEWS — placeholders only. These are NOT genuine HOP customer reviews.
 * They are labelled "Sample" in the UI. Replace with real reviews (or a Google
 * Reviews widget) and set `siteConfig.reviews.useSamples = false`.
 */
export interface Testimonial { name: string; text: string; rating: number; photo?: string; sample: boolean }

export const testimonials: Testimonial[] = [
  { name: 'Sample student', rating: 5, sample: true, text: 'Sample review layout: a calm, patient instructor who explained everything clearly would be described here.' },
  { name: 'Sample student', rating: 5, sample: true, text: 'Sample review layout: a learner describing how their confidence grew over several lessons would appear here.' },
  { name: 'Sample student', rating: 5, sample: true, text: 'Sample review layout: feedback about test preparation and feeling ready on the day would appear here.' },
]
