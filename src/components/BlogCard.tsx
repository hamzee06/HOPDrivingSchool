import { Link } from 'react-router-dom'
import { fmtDate, type Post } from '../data/blogs'

export default function BlogCard({ post }: { post: Post }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg bg-white shadow-card">
      <Link to={`/blog/${post.slug}`} className="relative block h-48 overflow-hidden" tabIndex={-1} aria-hidden="true">
        <img src={post.image} alt="" loading="lazy" decoding="async" style={{ objectPosition: post.imagePos }} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <time dateTime={post.date} className="absolute left-3 top-3 rounded bg-brand px-2.5 py-1 text-xs font-extrabold text-navy">{fmtDate(post.date)}</time>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <span className="self-start rounded bg-navy px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-wide text-white">{post.category}</span>
        <h3 className="mt-3 text-lg font-bold leading-snug"><Link to={`/blog/${post.slug}`}>{post.title}</Link></h3>
        <p className="mt-2 flex-1 text-[0.93rem] leading-relaxed text-muted">{post.excerpt}</p>
        <Link to={`/blog/${post.slug}`} className="mt-4 text-sm font-extrabold uppercase tracking-wide text-navy hover:text-brand-600">Continue reading</Link>
      </div>
    </article>
  )
}
