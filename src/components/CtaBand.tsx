import Button from './Button'
import Magnetic from './Magnetic'
import SplitText from './SplitText'
import { siteConfig } from '../config/siteConfig'

export default function CtaBand({ title = 'Your Driving Journey Starts Here.', text = `Take the first step towards becoming a confident driver. Get in touch with ${siteConfig.name} today.` }: { title?: string; text?: string }) {
  return (
    <section className="relative overflow-hidden bg-navy text-white" aria-labelledby="cta-title">
      <img src="/images/city-dusk.jpg" alt="" loading="lazy" className="animate-kenburns absolute inset-0 h-full w-full object-cover opacity-25" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/50" />
      <div className="container-x relative py-16 sm:py-20">
        <h2 id="cta-title" className="max-w-2xl text-3xl font-extrabold leading-tight !text-white sm:text-5xl"><SplitText text={title} className="!text-white" /></h2>
        <p className="mt-4 max-w-xl text-lg text-white/80">{text}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Magnetic><Button to="/contact#booking" size="lg" variant="white">Book a Lesson</Button></Magnetic>
          <Magnetic><Button to="/contact" size="lg" variant="ghostLight">Contact Us</Button></Magnetic>
        </div>
      </div>
    </section>
  )
}
