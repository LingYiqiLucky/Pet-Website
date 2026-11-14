import { useSearchParams } from 'react-router'
import { PageHero } from '../components/PageHero'
import { Seo } from '../components/Seo'
import { siteConfig } from '../config/site'

export function ContactPage() {
  const [searchParams] = useSearchParams()
  const productReference = searchParams.get('product') ?? ''

  return (
    <>
      <Seo title="Contact" description="Contact BOBOTale about original pet products, future collections and business inquiries." />
      <PageHero eyebrow="Contact" title="Let's start a thoughtful conversation" description="Business contact details and the inquiry service are being prepared. The form below shows the planned information structure." />
      <section className="section contact-section">
        <div className="container contact-grid">
          <div className="contact-details">
            <p className="eyebrow">Business inquiries</p>
            <h2>Tell us what you are looking for</h2>
            <p>For product, partnership or future customization inquiries, please return once the official contact channel is confirmed.</p>
            <div className="contact-availability" role="note">
              <span aria-hidden="true" />
              Official contact channel pending confirmation
            </div>
            <dl className="contact-list">
              <div><dt>Business Email</dt><dd>{siteConfig.businessEmail}</dd></div>
              <div><dt>Company Address</dt><dd>{siteConfig.companyAddress}</dd></div>
            </dl>
          </div>
          <form className="contact-form" aria-describedby="form-status" onSubmit={(event) => event.preventDefault()}>
            <div className="form-heading">
              <p className="eyebrow">Inquiry preview</p>
              <h2>Planned inquiry form</h2>
            </div>
            <div className="form-row">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" type="text" autoComplete="name" required />
            </div>
            <div className="form-row">
              <label htmlFor="email">Business email</label>
              <input id="email" name="email" type="email" autoComplete="email" required />
            </div>
            <div className="form-row">
              <label htmlFor="company">Company</label>
              <input id="company" name="company" type="text" autoComplete="organization" />
            </div>
            <div className="form-row">
              <label htmlFor="subject">Inquiry type</label>
              <select id="subject" name="subject" defaultValue="general">
                <option value="general">General business inquiry</option>
                <option value="product">Product information</option>
                <option value="partnership">Partnership inquiry</option>
              </select>
            </div>
            {productReference && <input type="hidden" name="product" value={productReference} />}
            <div className="form-row">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows={6} required />
            </div>
            <p id="form-status" className="form-status">The inquiry form is not yet connected to a sending service. No information entered here will be submitted.</p>
            <button className="button primary form-submit" type="submit" disabled>Sending service not enabled</button>
          </form>
        </div>
      </section>
    </>
  )
}
