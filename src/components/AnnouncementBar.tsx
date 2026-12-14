import { Link } from 'react-router-dom'
import { siteConfig } from '../config/siteConfig'

export default function AnnouncementBar() {
  const a = siteConfig.announcement
  if (!a.enabled) return null
  return (
    <div className="bg-brand text-white">
      <div className="container-x flex min-h-9 items-center justify-center gap-3 py-1.5 text-center text-[0.8rem] font-medium sm:text-sm">
        <span>{a.text}</span>
        {a.linkLabel && <Link to={a.linkTo} className="font-semibold underline underline-offset-2 hover:no-underline">{a.linkLabel} →</Link>}
      </div>
    </div>
  )
}
