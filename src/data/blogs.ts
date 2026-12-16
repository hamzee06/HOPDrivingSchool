/**
 * BLOG — general educational articles for learner drivers. Facts here are general
 * UK learner guidance; test rules and fees change, so each article points to GOV.UK.
 * `body` is structured content: h2 headings, paragraphs and lists.
 */
export type Block =
  | { type: 'h2'; text: string }
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }

export interface Post {
  slug: string
  title: string
  category: 'Beginners' | 'Test Tips' | 'Confidence' | 'Lessons'
  date: string
  readMins: number
  excerpt: string
  image: string
  imagePos: string
  body: Block[]
}

export const posts: Post[] = [
  {
    slug: 'how-to-prepare-for-your-first-driving-lesson',
    title: 'How to Prepare for Your First Driving Lesson',
    category: 'Beginners',
    date: '2026-11-03',
    readMins: 4,
    excerpt: 'Provisional licence, comfortable shoes and a calm mindset: everything to sort before you sit behind the wheel.',
    image: '/images/DrivingSchool1.jpg', imagePos: '50% 42%',
    body: [
      { type: 'p', text: 'Your first lesson is about getting comfortable, not being perfect. A little preparation helps you make the most of it.' },
      { type: 'h2', text: 'Bring the essentials' },
      { type: 'ul', items: ['Your photocard provisional driving licence (you must have it with you)', 'Glasses or contact lenses if you need them for driving', 'Flat, comfortable shoes with a thin sole'] },
      { type: 'h2', text: 'Know the basics' },
      { type: 'p', text: 'You do not need to know how to drive, but a quick look at the Highway Code helps. Your instructor will explain the controls and take you through your first moves in a quiet area.' },
      { type: 'h2', text: 'Look after yourself' },
      { type: 'p', text: 'Get a good night of sleep, eat beforehand and arrive a few minutes early. Tell your instructor about any nerves so they can plan the lesson around you.' },
      { type: 'p', text: 'Check the latest licence rules on GOV.UK if you are unsure whether you can start driving yet.' },
    ],
  },
  {
    slug: 'common-driving-test-mistakes',
    title: '10 Common Driving Test Mistakes',
    category: 'Test Tips',
    date: '2026-10-20',
    readMins: 5,
    excerpt: 'Learn from the mistakes that most often cost learners marks, and how to avoid them on test day.',
    image: '/images/DrivingSchool2.jpg', imagePos: '50% 64%',
    body: [
      { type: 'p', text: 'Most test faults are habits that can be practised away. These are areas examiners commonly look at closely.' },
      { type: 'ul', items: ['Not checking mirrors before signalling, moving off or changing speed', 'Poor observation at junctions, especially when emerging', 'Hesitating unnecessarily or making progress too slowly', 'Incorrect positioning on the road or at roundabouts', 'Mistakes with speed: too fast for conditions, or too cautious', 'Failing to use signals clearly and at the right time', 'Poor control while reversing or parking', 'Misjudging space when passing parked cars', 'Not following road signs and markings', 'Letting nerves take over instead of focusing on the next task'] },
      { type: 'h2', text: 'What to do about it' },
      { type: 'p', text: 'Ask your instructor for mock tests, and record which faults repeat. Practise those scenarios until they feel automatic.' },
    ],
  },
  {
    slug: 'how-to-build-confidence-behind-the-wheel',
    title: 'How to Build Confidence Behind the Wheel',
    category: 'Confidence',
    date: '2026-10-05',
    readMins: 4,
    excerpt: 'Practical ways to settle your nerves, from breathing techniques to a smarter lesson routine.',
    image: '/images/DrivingSchool3-cropped.jpg', imagePos: '50% 50%',
    body: [
      { type: 'p', text: 'Nerves are normal. The goal is to turn them into focus.' },
      { type: 'h2', text: 'Practise in small steps' },
      { type: 'p', text: 'Master one skill at a time, then link it with the next. Ask your instructor to repeat routes until they feel familiar.' },
      { type: 'h2', text: 'Use a pre-drive routine' },
      { type: 'ul', items: ['Adjust seat, mirrors and head restraint', 'Take three slow breaths before you move off', 'Say what you will do next in your head: mirror, signal, manoeuvre'] },
      { type: 'h2', text: 'Reflect after lessons' },
      { type: 'p', text: 'Write down one thing that went well and one to improve. Progress is easier to see on paper.' },
    ],
  },
  {
    slug: 'automatic-vs-manual-driving-lessons',
    title: 'Automatic vs Manual Driving Lessons',
    category: 'Lessons',
    date: '2026-09-18',
    readMins: 4,
    excerpt: 'Which one should you learn in? Compare the pros, cons and what each licence lets you drive.',
    image: '/images/DrivingSchool2.jpg', imagePos: '50% 64%',
    body: [
      { type: 'h2', text: 'Automatic' },
      { type: 'p', text: 'No clutch or gear lever to manage, so you can focus on observation and road positioning. A test pass in an automatic gives you an automatic-only licence in Great Britain.' },
      { type: 'h2', text: 'Manual' },
      { type: 'p', text: 'You will need more practice at first, but a manual pass lets you drive both manual and automatic cars.' },
      { type: 'h2', text: 'Which should you choose?' },
      { type: 'ul', items: ['Planning an electric car? Automatic is likely enough.', 'Want maximum flexibility, or may drive different cars? Consider manual.', 'Very nervous? Automatic can reduce the initial workload.'] },
      { type: 'p', text: 'Check the current licence categories on GOV.UK, and ask your instructor which option suits you.' },
    ],
  },
  {
    slug: 'what-happens-during-a-practical-driving-test',
    title: 'What Happens During a Practical Driving Test?',
    category: 'Test Tips',
    date: '2026-09-02',
    readMins: 5,
    excerpt: 'From the eyesight check to independent driving: a clear walkthrough of the car practical test.',
    image: '/images/DrivingSchool1.jpg', imagePos: '50% 42%',
    body: [
      { type: 'p', text: 'The car practical test is designed to see whether you can drive safely and independently. Here is the usual order of events.' },
      { type: 'h2', text: '1. Eyesight check and vehicle questions' },
      { type: 'p', text: 'You will read a number plate at a set distance, then answer a Show Me, Tell Me question about the vehicle.' },
      { type: 'h2', text: '2. General driving' },
      { type: 'p', text: 'You will drive on a mix of roads, including junctions, roundabouts and possibly dual carriageways. The examiner gives directions clearly.' },
      { type: 'h2', text: '3. Independent driving' },
      { type: 'p', text: 'Around 20 minutes of the test involves driving independently, following either a sat nav or road signs.' },
      { type: 'h2', text: '4. Manoeuvres and result' },
      { type: 'p', text: 'You will be asked to complete one manoeuvre. At the end the examiner tells you the result and gives feedback.' },
      { type: 'p', text: 'Rules, durations and fault limits are set by the DVSA — always check GOV.UK for current details.' },
    ],
  },
]
export const getPost = (slug?: string) => posts.find((p) => p.slug === slug)
export const fmtDate = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
