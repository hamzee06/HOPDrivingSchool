import { Link } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import { hasWhatsApp, whatsappHref } from '../config/siteConfig'

/** Floating contact button. Uses WhatsApp when a number is configured, otherwise points to the contact form. */
export default function WhatsAppButton() {
  const cls = 'animate-ring fixed bottom-5 right-5 z-30 flex items-center gap-2 rounded-full bg-navy px-4 py-3 text-sm font-bold text-brand shadow-lift ring-2 ring-brand transition hover:scale-105 hover:bg-navy-800'
  if (hasWhatsApp()) {
    return (
      <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className={cls} aria-label="Chat with HOP Driving School on WhatsApp">
        <MessageCircle size={20} /><span className="hidden sm:inline">WhatsApp us</span>
      </a>
    )
  }
  return (
    <Link to="/contact#booking" className={cls} aria-label="Send us an enquiry">
      <MessageCircle size={20} /><span className="hidden sm:inline">Message us</span>
    </Link>
  )
}
