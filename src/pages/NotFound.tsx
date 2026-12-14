import Seo from '../utils/Seo'
import Button from '../components/Button'

export default function NotFound() {
  return (
    <section className="section">
      <Seo title="Page not found" description="The page you are looking for could not be found." path="/404" noindex />
      <div className="container-x py-12 text-center">
        <p className="font-display text-7xl font-extrabold text-brand">404</p>
        <h1 className="mt-4 text-3xl font-extrabold">Wrong turn — this page doesn’t exist</h1>
        <p className="mx-auto mt-3 max-w-md text-muted">The page may have moved or the link may be incorrect.</p>
        <div className="mt-8 flex justify-center gap-3"><Button to="/">Back to home</Button><Button to="/courses" variant="outline">View courses</Button></div>
      </div>
    </section>
  )
}
