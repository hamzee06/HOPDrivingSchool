import { Suspense } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'

/* ───────────────────────────────────────────────────────────────────────────
   STAGED LAUNCH — only the Home page is live right now.
   Every other page is still in the project (src/pages/*) and fully built; it is
   just switched off here. To release a page, uncomment BOTH its `lazy` import
   below AND its <Route> further down (and add `import { lazy } from 'react'`).
   Pages that are switched off redirect to "/" with a "coming soon" notice.
   ─────────────────────────────────────────────────────────────────────────── */
// import { lazy } from 'react'

// const About = lazy(() => import('./pages/About'))
// const Courses = lazy(() => import('./pages/Courses'))
// const CourseDetails = lazy(() => import('./pages/CourseDetails'))
// const AreasCovered = lazy(() => import('./pages/AreasCovered').then((m) => ({ default: m.AreasCovered })))
// const LocationPage = lazy(() => import('./pages/AreasCovered').then((m) => ({ default: m.LocationPage })))
// const Instructors = lazy(() => import('./pages/Instructors'))
// const SuccessStories = lazy(() => import('./pages/SuccessStories'))
// const Gallery = lazy(() => import('./pages/Gallery'))
// const Blog = lazy(() => import('./pages/Blog'))
// const BlogDetails = lazy(() => import('./pages/BlogDetails'))
// const FAQ = lazy(() => import('./pages/FAQ'))
// const Contact = lazy(() => import('./pages/Contact'))
// const PrivacyPolicy = lazy(() => import('./pages/Legal').then((m) => ({ default: m.PrivacyPolicy })))
// const Terms = lazy(() => import('./pages/Legal').then((m) => ({ default: m.Terms })))
// const ShowMeTellMe = lazy(() => import('./pages/Resources').then((m) => ({ default: m.ShowMeTellMe })))
// const TheoryTest = lazy(() => import('./pages/Resources').then((m) => ({ default: m.TheoryTest })))
// const TestPreparation = lazy(() => import('./pages/Resources').then((m) => ({ default: m.TestPreparation })))
// const FastTrack = lazy(() => import('./pages/Resources').then((m) => ({ default: m.FastTrack })))
// const NotFound = lazy(() => import('./pages/NotFound'))

const Loading = () => (
  <div className="grid min-h-[60vh] place-items-center" role="status" aria-label="Loading page">
    <div className="size-10 animate-spin rounded-full border-4 border-brand-50 border-t-brand" />
  </div>
)

/** Sends any page that is not live yet back to the homepage, with a notice (see Layout). */
function ComingSoon() {
  const { pathname } = useLocation()
  return <Navigate to="/" replace state={{ comingSoon: pathname, at: Date.now() }} />
}

export default function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />

          {/* <Route path="about" element={<About />} />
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
          <Route path="terms-and-conditions" element={<Terms />} /> */}

          {/* When all pages are live, replace this line with:
              <Route path="*" element={<NotFound />} /> */}
          <Route path="*" element={<ComingSoon />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
