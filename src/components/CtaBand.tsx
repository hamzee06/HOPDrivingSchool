import { ArrowRight } from 'lucide-react'
import Button from './Button'
import Magnetic from './Magnetic'
import SplitText from './SplitText'
import RouteLine from './RouteLine'
import { siteConfig } from '../config/siteConfig'

export default function CtaBand({ title = 'Your Driving Journey Starts Here.', text = `Take the first step towards becoming a confident driver. Get in touch with ${siteConfig.name} today.` }: { title?: string; text?: string }) {
  return (
    <section className="bg-white pb-6" aria-labelledby="cta-title">
     <div className="container-x">
      <div className="on-dark relative overflow-hidden rounded-[28px] bg-royal text-white">
      <img src="/images/DrivingSchool3-cropped.jpg" alt="" loading="lazy" className="animate-kenburns absolute inset-0 h-full w-full object-cover opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/40" />
      <RouteLine className="pointer-events-none absolute -right-4 bottom-0 hidden h-full w-[42%] md:block" />
      <div className="relative px-6 py-14 sm:px-12 sm:py-20">
        <h2 id="cta-title" className="max-w-2xl text-3xl font-extrabold leading-tight !text-white sm:text-5xl"><SplitText text={title} className="!text-white" /></h2>
        <p className="mt-4 max-w-xl text-lg text-white/80">{text}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Magnetic><Button to="/contact#booking" size="lg">Book a Lesson <ArrowRight size={18} /></Button></Magnetic>
          <Magnetic><Button to="/contact" size="lg" variant="ghostLight">Contact Us</Button></Magnetic>
        </div>
      </div>
      </div>
     </div>
    </section>
  )
}