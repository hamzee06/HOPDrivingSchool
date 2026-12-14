/**
 * INSTRUCTORS — placeholder profiles only. No real people or qualifications are implied.
 * Replace with verified details and real photographs supplied by HOP.
 */
export interface Instructor {
  slug: string
  name: string
  role: string
  bio: string
  qualifications: string[]
  experience: string
  approach: string
  photo: string
  placeholder: boolean
}

export const instructors: Instructor[] = [
  { slug: 'instructor-one', name: 'Instructor name', role: 'Driving Instructor', bio: 'Short biography to be supplied by HOP Driving School.', qualifications: [], experience: 'Experience to be confirmed', approach: 'Teaching approach to be supplied.', photo: '', placeholder: true },
  { slug: 'instructor-two', name: 'Instructor name', role: 'Driving Instructor', bio: 'Short biography to be supplied by HOP Driving School.', qualifications: [], experience: 'Experience to be confirmed', approach: 'Teaching approach to be supplied.', photo: '', placeholder: true },
  { slug: 'instructor-three', name: 'Instructor name', role: 'Driving Instructor', bio: 'Short biography to be supplied by HOP Driving School.', qualifications: [], experience: 'Experience to be confirmed', approach: 'Teaching approach to be supplied.', photo: '', placeholder: true },
]
