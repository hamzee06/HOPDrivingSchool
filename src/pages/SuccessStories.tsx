import { Trophy } from 'lucide-react'
import Seo from '../utils/Seo'
import { PageHero } from '../components/Section'
import CtaBand from '../components/CtaBand'
import Button from '../components/Button'

/** Add genuine, permission-cleared stories here. Nothing is shown as a story until it exists. */
interface Story { name: string; text: string; photo?: string }
const stories: Story[] = []

export default function SuccessStories() {
  return (
    <>
      <Seo title="Student Success Stories" description="Celebrate learner achievements and first-time passes with HOP Driving School." path="/success-stories" />
      <PageHero eyebrow="Success stories" title="Celebrating every pass" text="Real stories and photographs from HOP learners, shared with their permission." crumbs={[{ label: 'Home', to: '/' }, { label: 'Success Stories' }]} />
      <section className="section">
        <div className="container-x">
          {stories.length === 0 ? (
            <div className="card mx-auto max-w-2xl p-10 text-center">
              <Trophy size={44} className="mx-auto text-brand" />
              <h2 className="mt-4 text-2xl font-extrabold">Our first success stories are coming soon</h2>
              <p className="mt-3 text-muted">We only publish genuine results and photographs that students have agreed to share. Be part of the first chapter.</p>
              <Button to="/contact#booking" className="mt-6">Start your journey</Button>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-3">
              {stories.map((s) => (
                <article key={s.name} className="card overflow-hidden">{s.photo && <img src={s.photo} alt={`${s.name} celebrating`} loading="lazy" className="h-56 w-full object-cover" />}<div className="p-5"><h2 className="font-bold">{s.name}</h2><p className="mt-2 text-muted">{s.text}</p></div></article>
              ))}
            </div>
          )}
        </div>
      </section>
      <CtaBand />
    </>
  )
}
