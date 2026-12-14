import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'

const About = lazy(() => import('./pages/About'))
const Courses = lazy(() => import('./pages/Courses'))
const CourseDetails = lazy(() => import('./pages/CourseDetails'))
const AreasCovered = lazy(() => import('./pages/AreasCovered').then((m) => ({ default: m.AreasCovered })))
const LocationPage = lazy(() => import('./pages/AreasCovered').then((m) => ({ default: m.LocationPage })))
const Instructors = lazy(() => import('./pages/Instructors'))
const SuccessStories = lazy(() => import('./pages/SuccessStories'))
const Gallery = lazy(() => import('./pages/Gallery'))
const Blog = lazy(() => import('./pages/Blog'))
const BlogDetails = lazy(() => import('./pages/BlogDetails'))
const FAQ = lazy(() => import('./pages/FAQ'))
const Contact = lazy(() => import('./pages/Contact'))
const PrivacyPolicy = lazy(() => import('./pages/Legal').then((m) => ({ default: m.PrivacyPolicy })))
const Terms = lazy(() => import('./pages/Legal').then((m) => ({ default: m.Terms })))
const ShowMeTellMe = lazy(() => import('./pages/Resources').then((m) => ({ default: m.ShowMeTellMe })))
const TheoryTest = lazy(() => import('./pages/Resources').then((m) => ({ default: m.TheoryTest })))
const TestPreparation = lazy(() => import('./pages/Resources').then((m) => ({ default: m.TestPreparation })))
const FastTrack = lazy(() => import('./pages/Resources').then((m) => ({ default: m.FastTrack })))
const NotFound = lazy(() => import('./pages/NotFound'))

const Loading = () => (
  <div className="grid min-h-[60vh] place-items-center" role="status" aria-label="Loading page">
    <div className="size-10 animate-spin rounded-full border-4 border-brand-50 border-t-brand" />
  </div>
)

export default function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="courses" element={<Courses />} />
          <Route path="courses/:slug" element={<CourseDetails />} />
          <Route path="areas-covered" element={<AreasCovered />} />
          <Route path="areas-covered/:slug" element={<LocationPage />} />
          <Route path="instructors" element={<Instructors />} />
          <Route path="success-stories" element={<SuccessStories />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="blog" element={<Blog />} />
          <Route path="blog/:slug" element={<BlogDetails />} />
          <Route path="faq" element={<FAQ />} />
          <Route path="contact" element={<Contact />} />
          <Route path="resources/show-me-tell-me" element={<ShowMeTellMe />} />
          <Route path="resources/theory-test" element={<TheoryTest />} />
          <Route path="resources/driving-test-preparation" element={<TestPreparation />} />
          <Route path="resources/fast-track-test-information" element={<FastTrack />} />
          <Route path="privacy-policy" element={<PrivacyPolicy />} />
          <Route path="terms-and-conditions" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
