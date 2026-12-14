import { Link } from 'react-router-dom'
import { Clock } from 'lucide-react'
import { fmtDate, type Post } from '../data/blogs'

export default function BlogCard({ post }: { post: Post }) {
  return (
    <article className="card group flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <Link to={`/blog/${post.slug}`} className="block h-48 overflow-hidden" tabIndex={-1} aria-hidden="true">
        <img src={post.image} alt="" loading="lazy" decoding="async" style={{ objectPosition: post.imagePos }} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-3 text-xs font-semibold text-muted">
          <span className="rounded-full bg-brand-50 px-2.5 py-1 text-navy">{post.category}</span>
          <time dateTime={post.date}>{fmtDate(post.date)}</time>
          <span className="flex items-center gap-1"><Clock size={12} />{post.readMins} min</span>
        </div>
        <h3 className="mt-3 text-lg font-bold leading-snug"><Link to={`/blog/${post.slug}`} className="hover:underline underline-offset-4">{post.title}</Link></h3>
        <p className="mt-2 flex-1 text-[0.93rem] leading-relaxed text-muted">{post.excerpt}</p>
        <Link to={`/blog/${post.slug}`} className="mt-4 text-sm font-bold text-navy hover:underline">Read More →</Link>
      </div>
    </article>
  )
}
