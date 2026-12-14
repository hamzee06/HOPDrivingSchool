import Seo from '../utils/Seo'
import { PageHero } from '../components/Section'
import FAQAccordion from '../components/FAQAccordion'
import CtaBand from '../components/CtaBand'
import { faqs } from '../data/faqs'
import { faqSchema } from '../utils/schema'

export default function FAQ() {
  return (
    <>
      <Seo title="Frequently Asked Questions" description="Answers to common questions about booking driving lessons, lesson types, test preparation and areas covered." path="/faq" jsonLd={faqSchema(faqs)} />
      <PageHero eyebrow="FAQ" title="Frequently asked questions" text="Quick answers about lessons, booking and test preparation." crumbs={[{ label: 'Home', to: '/' }, { label: 'FAQ' }]} />
      <section className="section"><div className="container-x max-w-3xl"><FAQAccordion items={faqs} /></div></section>
      <CtaBand />
    </>
  )
}
