import { assets } from '../config/assets'
import { Seo } from '../components/Seo'
import { siteConfig } from '../config/site'

export function ContactPage() {
  return (
    <>
      <Seo title="Contact" description="Explore the BOBOTale story, factory preview and external business contact channels." />
      <h1 className="sr-only">Contact</h1>
      <section className="contact-banner"><img src={assets.contactBanner.src} width={assets.contactBanner.width} height={assets.contactBanner.height} alt={assets.contactBanner.alt} /></section>
      <section className="section contact-story" id="our-story">
        <div className="container contact-story-grid">
          <div><p className="eyebrow">Our Story</p><h2>Every little life has its own story</h2><p>BOBOTale was born from a simple belief: pets are family, and thoughtful everyday products can make life together warmer.</p></div>
          <img src={assets.storyIllustration.src} width={assets.storyIllustration.width} height={assets.storyIllustration.height} alt={assets.storyIllustration.alt} loading="lazy" />
        </div>
      </section>
      <section className="section factory-section">
        <div className="container"><div className="factory-heading"><div><p className="eyebrow">Our Factory</p><h2>Made with care and purpose</h2><p>Factory information and production details are being verified. The images below are preview placeholders until approved factory photography is supplied.</p></div><img src={assets.contactDecorations.paw} width="160" height="160" alt="" aria-hidden="true" /></div><div className="factory-grid">{assets.factoryImages.map((image) => <img key={image.src} src={image.src} width={image.width} height={image.height} alt={image.alt} loading="lazy" />)}</div></div>
      </section>
      <section className="section contact-info-section">
        <div className="container contact-info-grid"><div><p className="eyebrow">Contact Us</p><h2>We’d love to hear from you</h2><dl className="contact-list"><div><dt>Email</dt><dd>{siteConfig.businessEmail}</dd></div><div><dt>Phone</dt><dd>{siteConfig.phone}</dd></div><div><dt>WeChat</dt><dd>{siteConfig.wechat}</dd></div><div><dt>WhatsApp</dt><dd>{siteConfig.whatsapp}</dd></div><div><dt>Address</dt><dd>{siteConfig.companyAddress}</dd></div></dl><p className="contact-pending">Contact details are placeholders and must be replaced before publication.</p></div><div className="contact-art"><img className="contact-stamp" src={assets.contactDecorations.stamp} width="237" height="111" alt="" aria-hidden="true" /><img className="contact-envelope" src={assets.contactDecorations.envelope} width="364" height="234" alt="" aria-hidden="true" /></div></div>
      </section>
    </>
  )
}
