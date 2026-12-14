import { useState } from 'react'
import Seo from '../utils/Seo'
import { PageHero } from '../components/Section'
import BlogCard from '../components/BlogCard'
import CtaBand from '../components/CtaBand'
import { posts } from '../data/blogs'

const cats = ['All', ...Array.from(new Set(posts.map((p) => p.category)))]

export default function Blog() {
  const [cat, setCat] = useState('All')
  const list = cat === 'All' ? posts : posts.filter((p) => p.category === cat)
  return (
    <>
      <Seo title="Driving Blog: Tips, Guides & Test Advice" description="Practical advice for learner drivers: first lesson tips, test mistakes to avoid, building confidence and more." path="/blog" />
      <PageHero eyebrow="Blog" title="Tips, guides and test advice" text="Helpful articles to support you at every stage of learning to drive." crumbs={[{ label: 'Home', to: '/' }, { label: 'Blog' }]} />
      <section className="section">
        <div className="container-x">
          <div role="group" aria-label="Filter articles by category" className="mb-8 flex flex-wrap gap-2">
            {cats.map((c) => <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)} className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${cat === c ? 'border-brand bg-brand text-white' : 'border-line bg-white text-navy hover:border-brand hover:text-brand'}`}>{c}</button>)}
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{list.map((p) => <BlogCard key={p.slug} post={p} />)}</div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
