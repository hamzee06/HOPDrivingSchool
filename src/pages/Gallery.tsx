import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Seo from '../utils/Seo'
import { Stagger, StaggerItem } from '../components/Stagger'
import { PageHero } from '../components/Section'
import CtaBand from '../components/CtaBand'
import Lightbox, { type GalleryItem } from '../components/Lightbox'

/** Add real HOP photos to public/images and list them here. */
const items: (GalleryItem & { span?: string })[] = [
  { src: '/images/DrivingSchool2.jpg', alt: 'View from inside a car during a lesson, with the road ahead and a route notebook', span: 'sm:col-span-2 sm:row-span-2', pos: '50% 62%' },
  { src: '/images/DrivingSchool1.jpg', alt: 'Instructor and learner during a driving lesson, with the instructor taking notes', span: 'sm:row-span-2', pos: '50% 45%' },
  { src: '/images/DrivingSchool3-cropped.jpg', alt: 'Car driving through a cone course on a training ground', span: 'sm:col-span-3' },
]

export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <>
      <Seo title="Driving Lesson Gallery" description="Photos from driving lessons with HOP Driving School." path="/gallery" />
      <PageHero eyebrow="Gallery" title="Life on the road with HOP" text="Lessons, vehicles and learner milestones." crumbs={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]} />
      <section className="section">
        <div className="container-x">
          <p className="mb-8 rounded-xl border border-dashed border-line bg-mist p-4 text-sm text-muted">Add more lesson, vehicle and student photos (with permission) in <code>src/pages/Gallery.tsx</code>.</p>
          <Stagger as="ul" className="grid auto-rows-[220px] gap-4 sm:grid-cols-3">
            {items.map((it, i) => (
              <StaggerItem as="li" key={it.src} className={it.span ?? ''}>
                <button onClick={() => setOpen(i)} className="group relative block h-full w-full overflow-hidden rounded-2xl" aria-label={`Open image: ${it.alt}`}>
                  <img src={it.src} alt={it.alt} loading="lazy" style={{ objectPosition: it.pos }} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute inset-0 bg-navy/0 transition group-hover:bg-navy/20" />
                </button>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
      <AnimatePresence>{open !== null && <Lightbox items={items} index={open} onClose={() => setOpen(null)} onChange={setOpen} />}</AnimatePresence>
      <CtaBand />
    </>
  )
}
