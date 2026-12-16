import { siteConfig } from '../config/siteConfig'

export type CourseCategory = 'Lessons' | 'Packages' | 'Test' | 'Add-ons'
export type IconName =
  | 'zap' | 'cog' | 'sun' | 'moon' | 'calendar' | 'layers' | 'rocket' | 'flag' | 'key' | 'award'

export interface Course {
  slug: string
  title: string
  category: CourseCategory
  icon: IconName
  /** shown in the "Our Popular Driving Courses" section on the homepage */
  popular: boolean
  short: string
  intro: string
  benefits: string[]
  learn: string[]
  suitableFor: string
  lessonInfo: string
  image: string
  imagePos: string
  faqs: { q: string; a: string }[]
  related: string[]
  /** merged from siteConfig.courses (prices and durations are edited there) */
  offered: boolean
  price: string
  duration: string
}

type Base = Omit<Course, 'offered' | 'price' | 'duration'>

const IMG = { wheel: '/images/DrivingSchool1.jpg', road: '/images/DrivingSchool2.jpg', city: '/images/DrivingSchool3-cropped.jpg' }
/** Crop focus per photo (the supplied photos are portrait, so only the vertical position matters). */
const POS: Record<string, string> = { [IMG.wheel]: '50% 42%', [IMG.road]: '50% 64%', [IMG.city]: '50% 50%' }

const base: Base[] = [
  {
    slug: 'automatic-driving-lessons-weekday',
    title: 'Automatic Driving Lessons (Weekday Rate)',
    category: 'Lessons',
    icon: 'zap',
    popular: true,
    short: 'Learn in an automatic car with expert tuition, from first controls to confident everyday driving.',
    intro:
      'Automatic lessons take the clutch and gear changes out of the equation so you can concentrate on observation, judgement and road positioning. Our weekday rate gives you regular daytime practice with a patient instructor, building skills step by step.',
    benefits: ['Fewer controls to manage while you learn', 'More focus on junctions, hazards and road signs', 'A calm, steady start for nervous learners', 'Great preparation if you plan to drive an automatic or electric car'],
    learn: ['Cockpit checks and vehicle controls', 'Moving off, stopping and steering', 'Junctions, roundabouts and busy roads', 'Parking and manoeuvres', 'Independent driving and test-style routes'],
    suitableFor: 'Complete beginners, anxious learners and anyone planning to drive an automatic car.',
    lessonInfo: 'Booked as a 2-hour lesson at the weekday rate. Your instructor will agree a regular slot with you where availability allows.',
    image: IMG.wheel, imagePos: '30% 50%',
    faqs: [
      { q: 'Will an automatic licence let me drive a manual car?', a: 'In Great Britain, passing in an automatic car gives you an automatic-only licence. Check the current rules on GOV.UK if you may want to drive manuals later.' },
      { q: 'Is the practical test any different?', a: 'The test is the same; you simply take it in an automatic car.' },
    ],
    related: ['automatic-driving-lessons-evening', 'automatic-driving-lessons-weekend', 'block-booking-weekday'],
  },
  {
    slug: 'automatic-driving-lessons-evening',
    title: 'Automatic Driving Lessons (Evening Rate)',
    category: 'Lessons',
    icon: 'moon',
    popular: false,
    short: 'Evening automatic lessons that fit around work or study, with expert one-to-one instruction.',
    intro:
      'Evening lessons are ideal if your days are taken up with work, college or university. You get the same structured, one-to-one automatic tuition, in slots that suit a busy schedule, plus valuable experience of driving as the light changes.',
    benefits: ['Fits around work and study', 'Experience of dusk and low-light driving', 'Keep learning through a busy working week', 'Same expert, personalised tuition'],
    learn: ['Using lights and checking visibility', 'Busier commuter-time traffic', 'Junctions and observation in low light', 'Parking and manoeuvres', 'Test-style routes'],
    suitableFor: 'Students and working professionals who can only learn after daytime hours.',
    lessonInfo: 'Booked as a 2-hour lesson at the evening rate. Evening availability varies by instructor and season.',
    image: IMG.city, imagePos: '20% 60%',
    faqs: [{ q: 'Are evening lessons available all year?', a: 'Availability depends on instructors and daylight hours. Tell us your preferred times when you enquire.' }],
    related: ['automatic-driving-lessons-weekday', 'automatic-driving-lessons-weekend', 'block-booking-evening'],
  },
  {
    slug: 'automatic-driving-lessons-weekend',
    title: 'Automatic Driving Lessons (Weekend Rate)',
    category: 'Lessons',
    icon: 'calendar',
    popular: false,
    short: 'Weekend automatic lessons for learners with a busy weekday schedule.',
    intro:
      'Our weekend lessons are designed for people who are busy Monday to Friday. Enjoy relaxed, focused automatic tuition on Saturdays or Sundays, with flexible sessions that help you prepare for your driving test at your own pace.',
    benefits: ['Perfect for a busy working week', 'Longer, calmer practice windows', 'Great for students and professionals', 'Build skills at a pace that suits you'],
    learn: ['Vehicle control and observation', 'Residential and quiet-road driving', 'Junctions and roundabouts', 'Manoeuvres', 'Test preparation'],
    suitableFor: 'Learners who are only free at weekends.',
    lessonInfo: 'Booked as a 2-hour lesson at the weekend rate. Weekend slots are popular, so book early.',
    image: IMG.road, imagePos: '70% 50%',
    faqs: [{ q: 'Can I book the same weekend slot every week?', a: 'Where availability allows, a regular weekly slot is the best way to keep your progress steady.' }],
    related: ['automatic-driving-lessons-weekday', 'automatic-driving-lessons-evening', 'block-booking-weekend'],
  },
  {
    slug: 'driving-test-car-hire',
    title: 'Driving Test Car Hire',
    category: 'Test',
    icon: 'key',
    popular: false,
    short: 'Book our car for your test day, with a one-hour lesson included so you arrive comfortable and ready.',
    intro:
      'Take your practical test in a car you know. This package includes a one-hour lesson beforehand to get comfortable, run through your checks and settle your nerves. Our vehicle is insured and well maintained, so test day is one less thing to worry about.',
    benefits: ['A car you are already used to', 'One-hour warm-up lesson included', 'Insured, well-maintained vehicle', 'Calmer start to test day'],
    learn: ['Pre-test checks and Show Me, Tell Me questions', 'Test-day routine and timings', 'A final run through test-style driving'],
    suitableFor: 'Learners with a practical test already booked.',
    lessonInfo: 'A single package including a one-hour lesson before your test. Subject to availability, so book as early as you can.',
    image: IMG.wheel, imagePos: '60% 50%',
    faqs: [{ q: 'Do I need to book my test myself?', a: 'Yes. Practical tests are booked through GOV.UK. Once you have your date, get in touch to reserve the car.' }],
    related: ['intensive-driving-courses', 'pass-plus', 'practical-test-preparation'],
  },
  {
    slug: 'block-booking-weekday',
    title: '10 Hours Block Lesson (Weekday Rate)',
    category: 'Packages',
    icon: 'layers',
    popular: true,
    short: 'Ten hours of weekday lessons at a discounted rate, ideal for steady, structured progress.',
    intro:
      'Maximise your learning and save with our 10-hour weekday block. Booking in a block gives you continuity, a clear plan and a lower rate than paying for single lessons, so you can keep moving towards your test.',
    benefits: ['Lower rate than single lessons', 'Regular, reserved lesson slots', 'A clear plan from first lesson to test-ready', 'Progress reviews with your instructor'],
    learn: ['Core vehicle control', 'Road procedure and observation', 'Junctions, roundabouts and dual carriageways', 'Manoeuvres and parking', 'Test routes and independent driving'],
    suitableFor: 'Learners who want continuity, value and a structured plan.',
    lessonInfo: 'Ten hours of lessons at the weekday rate, booked in sessions agreed with your instructor.',
    image: IMG.wheel, imagePos: '80% 40%',
    faqs: [{ q: 'Do I have to use all ten hours at once?', a: 'No. Your hours are booked in sessions agreed with your instructor, so you can spread them out to suit your schedule.' }],
    related: ['automatic-driving-lessons-weekday', 'block-booking-weekend', 'block-booking-evening'],
  },
  {
    slug: 'block-booking-weekend',
    title: '10 Hours Block Lesson (Weekend Rate)',
    category: 'Packages',
    icon: 'layers',
    popular: false,
    short: 'Ten hours of weekend lessons at a discounted rate for steady progress.',
    intro:
      'Build your driving skills efficiently with our 10-hour weekend block. It is perfect for steady progress when weekdays are busy, at a better rate than booking individual lessons.',
    benefits: ['Lower rate than single lessons', 'Weekend slots reserved for you', 'Steady, structured progress', 'One clear plan to follow'],
    learn: ['Vehicle control and observation', 'Junctions and roundabouts', 'Manoeuvres and parking', 'Independent driving', 'Test preparation'],
    suitableFor: 'Learners who can only practise at weekends.',
    lessonInfo: 'Ten hours of lessons at the weekend rate, booked in sessions agreed with your instructor.',
    image: IMG.road, imagePos: '40% 50%',
    faqs: [{ q: 'Are weekend blocks limited?', a: 'Weekend availability is limited, so we recommend enquiring early.' }],
    related: ['automatic-driving-lessons-weekend', 'block-booking-weekday', 'block-booking-evening'],
  },
  {
    slug: 'block-booking-evening',
    title: '10 Hours Block Lesson (Evening Rate)',
    category: 'Packages',
    icon: 'layers',
    popular: false,
    short: 'Ten hours of evening lessons at a reduced rate to boost your skills around a busy day.',
    intro:
      'Boost your driving skills with a 10-hour evening block. Consistent progress is easier when your slots are booked in advance, and the block rate is lower than paying for single evening lessons.',
    benefits: ['Lower rate than single lessons', 'Fits around work and study', 'Consistent progress with booked slots', 'Experience of driving in lower light'],
    learn: ['Driving with lights and in low light', 'Busier junctions and commuter traffic', 'Manoeuvres and parking', 'Independent driving', 'Test preparation'],
    suitableFor: 'Students and professionals who learn after daytime hours.',
    lessonInfo: 'Ten hours of lessons at the evening rate, booked in sessions agreed with your instructor.',
    image: IMG.city, imagePos: '60% 50%',
    faqs: [{ q: 'Can I switch between evening and weekday hours?', a: 'Ask us when you enquire. Rates are set per block, so we will confirm what is possible.' }],
    related: ['automatic-driving-lessons-evening', 'block-booking-weekday', 'block-booking-weekend'],
  },
  {
    slug: 'intensive-driving-courses',
    title: 'Intensive Driving Courses',
    category: 'Packages',
    icon: 'rocket',
    popular: false,
    short: 'A focused 25-hour course designed to help you learn quickly and prepare for your test with confidence.',
    intro:
      'Our intensive courses are designed to help you learn quickly and confidently in a shorter time frame. They are ideal for learners who want to progress fast or prepare for a test, with structured lessons that keep your skills fresh from one day to the next.',
    benefits: ['Rapid, focused progress', 'Skills stay fresh from day to day', 'Can be timed around a booked test', 'Charged per hour, so costs are clear'],
    learn: ['Core vehicle control', 'Road procedure and observation', 'Manoeuvres and parking', 'Mock test practice'],
    suitableFor: 'Learners with a flexible schedule who prefer fast, immersive learning.',
    lessonInfo: 'A 25-hour course charged per hour. The schedule is tailored to you after an initial discussion.',
    image: IMG.city, imagePos: '80% 50%',
    faqs: [{ q: 'Will I definitely pass at the end?', a: 'No instructor can guarantee a pass. Intensive courses give concentrated practice, but test readiness depends on your progress.' }],
    related: ['driving-test-car-hire', 'block-booking-weekday', 'automatic-driving-lessons-weekday'],
  },
  {
    slug: 'pass-plus',
    title: 'Pass Plus Courses',
    category: 'Add-ons',
    icon: 'award',
    popular: false,
    short: 'Go beyond the basics: extra training for newly qualified drivers across a range of real-world conditions.',
    intro:
      'Pass Plus is for newly qualified drivers who want to take their skills further. This six-hour course builds experience on motorways, at night, in all weather and in other situations you may not have met while learning.',
    benefits: ['Broader real-world experience', 'More confidence on faster roads', 'May help with some insurers (check with your provider)'],
    learn: ['Town driving', 'All-weather driving', 'Out-of-town and rural roads', 'Night driving', 'Dual carriageways', 'Motorways'],
    suitableFor: 'Newly qualified drivers.',
    lessonInfo: 'A 6-hour course, scheduled with your instructor after you pass your test.',
    image: IMG.city, imagePos: '50% 40%',
    faqs: [{ q: 'Is Pass Plus compulsory?', a: 'No, it is optional.' }],
    related: ['intensive-driving-courses', 'driving-test-car-hire', 'block-booking-weekday'],
  },
  {
    slug: 'manual-driving-lessons',
    title: 'Manual Driving Lessons',
    category: 'Lessons',
    icon: 'cog',
    popular: false,
    short: 'Build full clutch and gear control and earn a licence that covers both manual and automatic cars.',
    intro:
      'Manual lessons teach clutch control, gear selection and smooth progress. Passing in a manual car gives you a licence that covers both manual and automatic vehicles. Availability and pricing for manual lessons are still to be confirmed.',
    benefits: ['A licence covering manual and automatic cars', 'Step-by-step clutch control coaching', 'Wider choice when buying your first car'],
    learn: ['Clutch control and gear changes', 'Hill starts and slow-speed control', 'Roundabouts, junctions and dual carriageways', 'Reverse parking and manoeuvres'],
    suitableFor: 'Learners who want maximum flexibility on the road.',
    lessonInfo: 'Ask us whether manual lessons are currently available in your area.',
    image: IMG.road, imagePos: '50% 50%',
    faqs: [{ q: 'Is manual harder to learn?', a: 'It takes extra practice at first because of clutch control, but most learners get there with steady, structured lessons.' }],
    related: ['automatic-driving-lessons-weekday', 'block-booking-weekday', 'intensive-driving-courses'],
  },
  {
    slug: 'practical-test-preparation',
    title: 'Practical Test Preparation',
    category: 'Test',
    icon: 'flag',
    popular: false,
    short: 'Mock tests, test-route practice and tips to help you walk into your test calm and ready.',
    intro:
      'Targeted practice for learners close to test standard: mock tests, independent driving practice and feedback on the faults examiners most often record. Pricing for this standalone service is still to be confirmed.',
    benefits: ['Mock tests under test-style conditions', 'Familiarity with typical test routes', 'Honest feedback and focused practice', 'Show Me, Tell Me revision'],
    learn: ['Independent driving and following directions', 'Show Me, Tell Me questions', 'Parking and manoeuvres', 'Managing nerves on test day'],
    suitableFor: 'Learners approaching test standard.',
    lessonInfo: 'Sessions are booked to match your test date.',
    image: IMG.road, imagePos: '40% 50%',
    faqs: [{ q: 'Can you book my test for me?', a: 'Tests are booked on GOV.UK. We can guide you through the process.' }],
    related: ['driving-test-car-hire', 'intensive-driving-courses', 'block-booking-weekday'],
  },
]

export const courses: Course[] = base.map((c) => {
  const s = siteConfig.courses[c.slug] ?? { offered: false, price: '', duration: '' }
  return { ...c, imagePos: POS[c.image] ?? c.imagePos, offered: s.offered, price: s.price, duration: s.duration }
})

export const getCourse = (slug?: string) => courses.find((c) => c.slug === slug)
export const priceLabel = (c: Course) => c.price || 'Price on request'
export const durationLabel = (c: Course) => c.duration || 'Duration on request'
export const courseCategories: ('All' | CourseCategory)[] = ['All', 'Lessons', 'Packages', 'Test', 'Add-ons']
