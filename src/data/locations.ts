/**
 * AREAS WE COVER — editable placeholders.
 * `confirmed: false` entries are shown as "coverage to be confirmed" and are
 * kept out of the sitemap and out of structured data. Replace the example
 * names with the real service areas and flip `confirmed` to true.
 */
export interface Location {
  slug: string
  name: string
  postcodes: string
  blurb: string
  confirmed: boolean
}

export const locations: Location[] = [
  { slug: 'area-one', name: 'Area One (edit me)', postcodes: 'Add postcode districts', blurb: 'Replace this entry with a real town or city HOP serves, and add local test-centre and route information.', confirmed: false },
  { slug: 'area-two', name: 'Area Two (edit me)', postcodes: 'Add postcode districts', blurb: 'Replace this entry with a real town or city HOP serves.', confirmed: false },
  { slug: 'area-three', name: 'Area Three (edit me)', postcodes: 'Add postcode districts', blurb: 'Replace this entry with a real town or city HOP serves.', confirmed: false },
]
export const getLocation = (slug?: string) => locations.find((l) => l.slug === slug)
