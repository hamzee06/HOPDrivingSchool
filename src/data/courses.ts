import { siteConfig } from '../config/siteConfig'

export type CourseCategory = 'Lessons' | 'Packages' | 'Test' | 'Add-ons'
export type IconName =
  | 'zap' | 'cog' | 'sun' | 'moon' | 'calendar' | 'layers' | 'rocket' | 'flag' | 'key' | 'award'

export interface Course {
  slug: string
  title: string
  category: CourseCategory
  icon: IconName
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
  /** merged from siteConfig.courses */
  offered: boolean
  price: string
  duration: string
}

type Base = Omit<Course, 'offered' | 'price' | 'duration'>

const base: Base[] = [
  {
    slug: 'automatic-driving-lessons',
    title: 'Automatic Driving Lessons',
    category: 'Lessons',
    icon: 'zap',
    short: 'Learn without a clutch or gears so you can focus on road awareness, observation and confidence.',
    intro:
      'Automatic lessons remove the clutch and gear changes so you can concentrate on the skills that matter most: observation, judgement and control. They are a popular route for nervous learners and anyone who wants to feel at ease behind the wheel sooner.',
    benefits: ['Fewer controls to manage while you learn', 'More attention on junctions, hazards and road signs', 'A calm, steady introduction to driving', 'Ideal if you plan to drive an automatic or electric car'],
    learn: ['Cockpit checks and vehicle controls', 'Moving off, stopping and steering', 'Junctions, roundabouts and busy roads', 'Parking and manoeuvres', 'Independent driving and test-style routes'],
    suitableFor: 'Complete beginners, anxious learners and drivers planning to own an automatic or electric car.',
    lessonInfo: 'Lesson length, frequency and start dates are agreed with your instructor to suit your progress.',
    image: '/images/hero-driver.jpg', imagePos: '30% 50%',
    faqs: [
      { q: 'Will an automatic licence let me drive a manual car?', a: 'In Great Britain, passing your test in an automatic car gives you an automatic-only licence. Check the current rules on GOV.UK if you may want to drive manuals later.' },
      { q: 'Is the test any different?', a: 'The practical test is the same; you simply take it in an automatic car.' },
    ],
    related: ['manual-driving-lessons', 'block-booking', 'practical-test-preparation'],
  },
  {
    slug: 'manual-driving-lessons',
    title: 'Manual Driving Lessons',
    category: 'Lessons',
    icon: 'cog',
    short: 'Build full clutch and gear control and earn a licence that covers both manual and automatic cars.',
    intro:
      'Manual lessons teach clutch control, gear selection and smooth progress from the very first session. Passing in a manual car gives you a licence that covers both manual and automatic vehicles.',
    benefits: ['A licence covering manual and automatic cars', 'Step-by-step clutch control coaching', 'Wider choice when buying your first car', 'Progress at a pace that suits you'],
    learn: ['Clutch control and gear changes', 'Hill starts and slow-speed control', 'Roundabouts, junctions and dual carriageways', 'Reverse parking and manoeuvres', 'Test routes and independent driving'],
    suitableFor: 'Learners who want maximum flexibility on the road, or who plan to drive a manual car.',
    lessonInfo: 'Lesson length, frequency and start dates are agreed with your instructor to suit your progress.',
    image: '/images/suv-road.jpg', imagePos: '50% 50%',
    faqs: [{ q: 'Is manual harder to learn?', a: 'It takes extra practice at first because of clutch control, but most learners get there with steady, structured lessons.' }],
    related: ['automatic-driving-lessons', 'block-booking', 'intensive-driving-courses'],
  },
  {
    slug: 'weekday-driving-lessons',
    title: 'Weekday Driving Lessons',
    category: 'Lessons',
    icon: 'sun',
    short: 'Daytime lessons Monday to Friday with consistent routines and quieter road conditions.',
    intro: 'Weekday lessons suit learners with flexible daytime schedules, and give you regular practice across varied traffic conditions.',
    benefits: ['Regular weekly routine', 'Experience of different traffic levels', 'Good fit for students, shift workers and parents', 'Easier to keep momentum between lessons'],
    learn: ['Everyday road positioning and observation', 'Town and rural driving', 'Junctions and roundabouts', 'Manoeuvres and parking', 'Hazard awareness'],
    suitableFor: 'Learners who can drive during weekday daytime hours.',
    lessonInfo: 'Available slots depend on instructor availability and your area.',
    image: '/images/city-dusk.jpg', imagePos: '50% 50%',
    faqs: [{ q: 'Can I choose the same slot every week?', a: 'Where availability allows, a regular weekly slot is the best way to keep progress steady.' }],
    related: ['evening-driving-lessons', 'weekend-driving-lessons', 'block-booking'],
  },
  {
    slug: 'evening-driving-lessons',
    title: 'Evening Driving Lessons',
    category: 'Lessons',
    icon: 'moon',
    short: 'Fit lessons around work or study with after-hours slots where available.',
    intro: 'Evening lessons let you learn around your day, and help you gain experience of driving in lower light as the seasons change.',
    benefits: ['Fits around work and study', 'Experience in dusk and low-light conditions', 'Keep learning through the working week', 'Flexible booking where availability allows'],
    learn: ['Using lights and visibility checks', 'Driving in busier commuter periods', 'Junctions and observation in low light', 'Parking and manoeuvres', 'Test-style routes'],
    suitableFor: 'Anyone working or studying during the day.',
    lessonInfo: 'Evening slot availability varies by instructor and season.',
    image: '/images/city-dusk.jpg', imagePos: '20% 60%',
    faqs: [{ q: 'Are evening lessons available all year?', a: 'Availability depends on instructors and daylight. Ask us when you enquire.' }],
    related: ['weekday-driving-lessons', 'weekend-driving-lessons', 'block-booking'],
  },
  {
    slug: 'weekend-driving-lessons',
    title: 'Weekend Driving Lessons',
    category: 'Lessons',
    icon: 'calendar',
    short: 'Learn on Saturdays and Sundays when your week is busy.',
    intro: 'Weekend lessons give you a relaxed way to learn without disrupting your working week.',
    benefits: ['Perfect for busy weekdays', 'Longer, calmer practice windows', 'Great for students and professionals', 'Build skills at your own pace'],
    learn: ['Vehicle control and observation', 'Quiet-road and residential driving', 'Junctions and roundabouts', 'Manoeuvres', 'Test preparation'],
    suitableFor: 'Learners who are only free at weekends.',
    lessonInfo: 'Weekend availability is limited and booked on request.',
    image: '/images/suv-road.jpg', imagePos: '70% 50%',
    faqs: [{ q: 'Are weekends more expensive?', a: 'Pricing is set by HOP and will be shown on this page once confirmed.' }],
    related: ['weekday-driving-lessons', 'evening-driving-lessons', 'block-booking'],
  },
  {
    slug: 'block-booking',
    title: 'Block Booking Packages',
    category: 'Packages',
    icon: 'layers',
    short: 'Book several lessons together for structure, continuity and potential savings.',
    intro: 'Block bookings help you commit to a learning plan, keep a regular slot and may offer better value than single lessons.',
    benefits: ['Regular, reserved lesson slots', 'A clear progress plan', 'Potential savings over single bookings', 'One simple payment arrangement'],
    learn: ['A structured plan from first lesson to test-ready', 'Progress reviews with your instructor', 'Skills practised in a logical order'],
    suitableFor: 'Learners who want continuity and a clear plan.',
    lessonInfo: 'Package sizes and any discounts will be listed once confirmed by HOP.',
    image: '/images/hero-driver.jpg', imagePos: '80% 40%',
    faqs: [{ q: 'Do you offer block booking discounts?', a: 'Package pricing will be confirmed by HOP and shown here. Contact us for current offers.' }],
    related: ['automatic-driving-lessons', 'manual-driving-lessons', 'intensive-driving-courses'],
  },
  {
    slug: 'intensive-driving-courses',
    title: 'Intensive Driving Courses',
    category: 'Packages',
    icon: 'rocket',
    short: 'Condensed, focused lessons over a short period to help you progress quickly.',
    intro: 'Intensive courses compress your learning into concentrated blocks, ideal when you need to get on the road quickly or learn best with immersion.',
    benefits: ['Rapid, focused progress', 'Skills stay fresh from day to day', 'Can be combined with a booked test date', 'Great for deadlines or fast starters'],
    learn: ['Core vehicle control', 'Road procedure and observation', 'Manoeuvres and test routes', 'Mock test practice'],
    suitableFor: 'Learners with a flexible schedule who prefer fast, immersive learning. A theory pass is usually needed before booking a test.',
    lessonInfo: 'Course length is tailored after an initial assessment.',
    image: '/images/city-dusk.jpg', imagePos: '80% 50%',
    faqs: [{ q: 'Will I definitely pass at the end?', a: 'No instructor can guarantee a pass. Intensive courses give you concentrated practice, but test readiness depends on your progress.' }],
    related: ['practical-test-preparation', 'block-booking', 'automatic-driving-lessons'],
  },
  {
    slug: 'practical-test-preparation',
    title: 'Practical Test Preparation',
    category: 'Test',
    icon: 'flag',
    short: 'Mock tests, test-route practice and tips to help you walk into your test calm and ready.',
    intro: 'Targeted practice for learners close to test standard: mock tests, independent driving practice, and feedback on the faults examiners most often record.',
    benefits: ['Mock tests under test-style conditions', 'Familiarity with typical test routes', 'Honest feedback and focused practice', 'Show Me, Tell Me revision'],
    learn: ['Independent driving and sat-nav following', 'Show Me, Tell Me questions', 'Reverse parking, pull-up on the right, bay park', 'Managing nerves on test day'],
    suitableFor: 'Learners approaching test standard.',
    lessonInfo: 'Sessions are booked to match your test date.',
    image: '/images/suv-road.jpg', imagePos: '40% 50%',
    faqs: [{ q: 'Can you book my test for me?', a: 'Tests are booked on GOV.UK. We can guide you through the process.' }],
    related: ['intensive-driving-courses', 'driving-test-car-hire', 'block-booking'],
  },
  {
    slug: 'driving-test-car-hire',
    title: 'Driving Test Car Hire',
    category: 'Test',
    icon: 'key',
    short: 'Use a familiar, dual-controlled lesson car for your practical test, with a warm-up lesson beforehand.',
    intro: 'Taking your test in a car you know can help you feel at ease. Test car hire is only available for HOP learners where confirmed.',
    benefits: ['A car you are used to', 'Dual controls', 'Optional pre-test warm-up'],
    learn: ['Pre-test checks and Show Me, Tell Me', 'Test-day routine and timings'],
    suitableFor: 'Learners with a booked practical test.',
    lessonInfo: 'Subject to availability and instructor agreement.',
    image: '/images/hero-driver.jpg', imagePos: '60% 50%',
    faqs: [{ q: 'Do I need to have lessons with HOP first?', a: 'Eligibility will be confirmed by HOP.' }],
    related: ['practical-test-preparation', 'intensive-driving-courses', 'block-booking'],
  },
  {
    slug: 'pass-plus',
    title: 'Pass Plus Courses',
    category: 'Add-ons',
    icon: 'award',
    short: 'Extra training for newly qualified drivers on motorways, night driving and more.',
    intro: 'Pass Plus is an optional course for new drivers that builds experience on town driving, all-weather, out-of-town, night, dual carriageways and motorways.',
    benefits: ['Broader real-world experience', 'Confidence on faster roads', 'May help with some insurers (check with your provider)'],
    learn: ['Town driving', 'All-weather driving', 'Out-of-town and rural roads', 'Night driving', 'Dual carriageways', 'Motorways'],
    suitableFor: 'Newly qualified drivers.',
    lessonInfo: 'Only offered where confirmed by HOP.',
    image: '/images/city-dusk.jpg', imagePos: '50% 40%',
    faqs: [{ q: 'Is Pass Plus compulsory?', a: 'No, it is optional.' }],
    related: ['intensive-driving-courses', 'practical-test-preparation', 'block-booking'],
  },
]

export const courses: Course[] = base.map((c) => {
  const s = siteConfig.courses[c.slug] ?? { offered: false, price: '', duration: '' }
  return { ...c, offered: s.offered, price: s.price, duration: s.duration }
})

export const getCourse = (slug?: string) => courses.find((c) => c.slug === slug)
export const priceLabel = (c: Course) => c.price || 'Price on request'
export const durationLabel = (c: Course) => c.duration || 'Duration on request'
export const courseCategories: ('All' | CourseCategory)[] = ['All', 'Lessons', 'Packages', 'Test', 'Add-ons']
