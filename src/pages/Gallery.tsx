import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Seo from '../utils/Seo'
import { Stagger, StaggerItem } from '../components/Stagger'
import { PageHero } from '../components/Section'
import CtaBand from '../components/CtaBand'
import Lightbox, { type GalleryItem } from '../components/Lightbox'

/** Add real HOP photos to public/images and list them here. */
const items: (GalleryItem & { span?: string })[] = [
  { src: '/images/hero-driver.jpg', alt: 'Driver’s hands on the steering wheel at dusk', span: 'sm:col-span-2 sm:row-span-2' },
  { src: '/images/suv-road.jpg', alt: 'Family-sized car on a quiet road' },
  { src: '/images/city-dusk.jpg', alt: 'City traffic at dusk' },
]

export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <>
      <Seo title="Driving Lesson Gallery" description="Photos from driving lessons with HOP Driving School." path="/gallery" />
      <PageHero eyebrow="Gallery" title="Life on the road with HOP" text="Lessons, vehicles and learner milestones." crumbs={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]} />
      <section className="section">
        <div className="container-x">
          <p className="mb-8 rounded-xl border border-dashed border-line bg-mist p-4 text-sm text-muted">These are stock photographs used as placeholders. Replace them with genuine HOP lesson, vehicle and student images (with permission) in <code>src/pages/Gallery.tsx</code>.</p>
          <Stagger as="ul" className="grid auto-rows-[220px] gap-4 sm:grid-cols-3">
            {items.map((it, i) => (
              <StaggerItem as="li" key={it.src} className={it.span ?? ''}>
                <button onClick={() => setOpen(i)} className="group relative block h-full w-full overflow-hidden rounded-2xl" aria-label={`Open image: ${it.alt}`}>
                  <img src={it.src} alt={it.alt} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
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
