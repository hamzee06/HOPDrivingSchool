import type { ReactNode } from 'react'
import Seo from '../utils/Seo'
import { PageHero } from '../components/Section'
import { hasEmail, siteConfig } from '../config/siteConfig'

function LegalShell({ title, path, desc, children }: { title: string; path: string; desc: string; children: ReactNode }) {
  return (
    <>
      <Seo title={title} description={desc} path={path} />
      <PageHero title={title} crumbs={[{ label: 'Home', to: '/' }, { label: title }]} />
      <section className="section">
        <div className="container-x max-w-3xl">
          <p className="mb-8 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900"><strong>Draft template.</strong> This text is a starting point and must be reviewed and completed by HOP (and ideally a legal adviser) before launch. Items in [square brackets] need confirming.</p>
          <div className="space-y-4 leading-relaxed text-ink [&_h2]:!mt-9 [&_h2]:text-2xl [&_h2]:font-extrabold [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-6">{children}</div>
        </div>
      </section>
    </>
  )
}
const contactLine = () => (hasEmail() ? siteConfig.contact.email : '[contact email to be added]')

export function PrivacyPolicy() {
  return (
    <LegalShell title="Privacy Policy" path="/privacy-policy" desc="How HOP Driving School collects, uses and protects your personal information.">
      <p><strong>Last updated:</strong> [date].</p>
      <p>{siteConfig.name} (“we”, “us”) is committed to protecting your personal data in line with UK GDPR and the Data Protection Act 2018. We are the data controller for information collected through this website. [Registered business name and ICO registration number, if applicable].</p>
      <h2>What we collect</h2>
      <p>When you complete a lesson enquiry or contact form we collect your name, email address, phone number, postcode or area, lesson preferences, experience level and any message you choose to include.</p>
      <h2>How we use it</h2>
      <ul><li>To respond to your enquiry and arrange lessons</li><li>To contact you about your booking</li><li>To improve our services and keep our website secure</li></ul>
      <h2>Legal basis</h2>
      <p>We process your information to take steps at your request before entering a contract, and for our legitimate interests in running and securing our business. Where we ask for consent, you may withdraw it at any time.</p>
      <h2>Sharing your data</h2>
      <p>We do not sell your data. We may share it with service providers who help us run the website and email (for example [email delivery provider]) under appropriate agreements.</p>
      <h2>Retention</h2>
      <p>We keep enquiry information for [retention period] unless you become a student, in which case records are kept as needed for your lessons and legal obligations.</p>
      <h2>Your rights</h2>
      <p>You can ask to access, correct, delete or restrict the use of your data, or object to its use. Contact us at {contactLine()}. You can also complain to the Information Commissioner’s Office at ico.org.uk.</p>
      <h2>Cookies</h2>
      <p>[Describe any cookies or analytics used. This starter website sets no tracking cookies by default.]</p>
    </LegalShell>
  )
}

export function Terms() {
  return (
    <LegalShell title="Terms & Conditions" path="/terms-and-conditions" desc="Terms and conditions for driving lessons with HOP Driving School.">
      <p><strong>Last updated:</strong> [date].</p>
      <h2>1. Our services</h2>
      <p>{siteConfig.name} provides driving lessons subject to instructor and vehicle availability. A request submitted on this website is an enquiry, not a confirmed booking. A lesson is booked only when we confirm it with you.</p>
      <h2>2. Learner requirements</h2>
      <ul><li>You must hold a valid provisional or full driving licence and bring it to your first lesson</li><li>You must meet the legal eyesight requirement for driving</li><li>You must not drive under the influence of alcohol, drugs or any substance that impairs driving</li></ul>
      <h2>3. Prices and payment</h2>
      <p>Prices are as agreed at booking. [Payment methods, timing and block-booking terms to be confirmed.]</p>
      <h2>4. Cancellations and changes</h2>
      <p>[Notice period and any cancellation fees to be confirmed by HOP.]</p>
      <h2>5. Driving tests</h2>
      <p>Tests are booked through GOV.UK. We cannot guarantee a test pass, test date or test availability.</p>
      <h2>6. Conduct and safety</h2>
      <p>The instructor may end a lesson if it is unsafe to continue. [Any related charges to be confirmed.]</p>
      <h2>7. Liability</h2>
      <p>Nothing in these terms limits liability that cannot be limited by law. [Further liability wording to be reviewed.]</p>
      <h2>8. Contact</h2>
      <p>Questions about these terms: {contactLine()}.</p>
    </LegalShell>
  )
}
