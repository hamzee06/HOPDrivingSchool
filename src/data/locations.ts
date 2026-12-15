/**
 * AREAS WE COVER — postcode districts supplied by the site owner.
 * `area` is the well-known local name for the district. Set `confirmed: false` to hide a
 * district from the sitemap and structured data while keeping the page.
 */
export interface Location {
  slug: string
  name: string
  area: string
  postcodes: string
  blurb: string
  confirmed: boolean
}

const mk = (code: string, area: string): Location => ({
  slug: code.toLowerCase(),
  name: code,
  area,
  postcodes: code,
  blurb: `Driving lessons and driving test preparation for learners in ${code} (${area}) and the surrounding area.`,
  confirmed: true,
})

export const locations: Location[] = [
  mk('SE4', 'Brockley'),
  mk('SE5', 'Camberwell'),
  mk('SE6', 'Catford'),
  mk('SE8', 'Deptford'),
  mk('SE10', 'Greenwich'),
  mk('SE13', 'Lewisham'),
  mk('SE14', 'New Cross'),
  mk('SE15', 'Peckham'),
  mk('SE19', 'Upper Norwood'),
  mk('SE20', 'Penge'),
  mk('SE21', 'Dulwich'),
  mk('SE22', 'East Dulwich'),
  mk('SE23', 'Forest Hill'),
  mk('SE24', 'Herne Hill'),
  mk('SW2', 'Brixton'),
  mk('SW9', 'Stockwell'),
]
export const getLocation = (slug?: string) => locations.find((l) => l.slug === slug)
