import { Link, useParams } from 'react-router-dom'
import { Clock } from 'lucide-react'
import Seo from '../utils/Seo'
import ParallaxImage from '../components/ParallaxImage'
import Reveal from '../components/Reveal'
import { Stagger, StaggerItem } from '../components/Stagger'
import BlogCard from '../components/BlogCard'
import CtaBand from '../components/CtaBand'
import { fmtDate, getPost, posts } from '../data/blogs'
import { breadcrumbSchema } from '../utils/schema'
import { canonical, siteConfig } from '../config/siteConfig'
import NotFound from './NotFound'

export default function BlogDetails() {
  const { slug } = useParams()
  const p = getPost(slug)
  if (!p) return <NotFound />
  const related = [...posts.filter((x) => x.slug !== p.slug && x.category === p.category), ...posts.filter((x) => x.slug !== p.slug && x.category !== p.category)].slice(0, 3)
  const path = `/blog/${p.slug}`
  return (
    <>
      <Seo
        title={p.title} description={p.excerpt} path={path} image={p.image} type="article"
        jsonLd={[
          { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.excerpt, datePublished: p.date, image: `${siteConfig.url}${p.image}`, mainEntityOfPage: canonical(path), author: { '@type': 'Organization', name: siteConfig.name }, publisher: { '@type': 'Organization', name: siteConfig.name } },
          breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }, { name: p.title, path }]),
        ]}
      />
      <article>
        <header className="bg-royal text-white">
          <div className="container-x max-w-4xl py-14 sm:py-20">
            <Link to="/blog" className="text-sm font-semibold text-sky hover:underline">← Back to blog</Link>
            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-white/70">
              <span className="rounded-full bg-white/10 px-3 py-1 font-semibold text-white">{p.category}</span>
              <time dateTime={p.date}>{fmtDate(p.date)}</time>
              <span className="flex items-center gap-1"><Clock size={14} />{p.readMins} min read</span>
            </div>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight !text-white sm:text-5xl">{p.title}</h1>
          </div>
        </header>
        <div className="container-x max-w-3xl py-12">
          <ParallaxImage src={p.image} alt="" pos={p.imagePos} className="mb-10 aspect-[16/8] w-full rounded-2xl" />
          <div className="space-y-5 text-[1.05rem] leading-relaxed text-ink">
            {p.body.map((b, i) => <Reveal key={i} y={16}>{b.type === 'h2' ? <h2 className="!mt-10 text-2xl font-extrabold">{b.text}</h2> : b.type === 'p' ? <p>{b.text}</p> : <ul className="list-disc space-y-2 pl-6 marker:text-navy">{b.items.map((it) => <li key={it}>{it}</li>)}</ul>}</Reveal>)}
          </div>
        </div>
      </article>
      <section className="section bg-mist">
        <div className="container-x"><h2 className="mb-8 text-2xl font-extrabold">Related articles</h2><Stagger className="grid gap-6 md:grid-cols-3">{related.map((r) => <StaggerItem key={r.slug}><BlogCard post={r} /></StaggerItem>)}</Stagger></div>
      </section>
      <CtaBand />
    </>
  )
}
