import { assets } from '../config/assets'
import { Seo } from '../components/Seo'
import { siteConfig } from '../config/site'

export function ContactPage() {
  return (
    <>
      <Seo title="Contact" description="Explore the BOBOTale story, manufacturing approach and business contact channels." />
      <section className="contact-story-hero" id="our-story">
        <img src={assets.contactBanner.src} width={assets.contactBanner.width} height={assets.contactBanner.height} alt={assets.contactBanner.alt} />
        <div className="container contact-story-copy">
          <div className="contact-heading-lockup">
            <img src={assets.contactSectionIcons.story} width="82" height="56" alt="" aria-hidden="true" />
            <h1>Our Story</h1>
          </div>
          <p>BOBOTale was born from a simple belief — that pets are not just companions, but family, and every little life has its own unique story.</p>
        </div>
      </section>
      <section className="section factory-section">
        <div className="container"><div className="factory-heading"><div><div className="contact-heading-lockup"><img src={assets.contactSectionIcons.factory} width="92" height="64" alt="" aria-hidden="true" /><h2>Our Factory</h2></div><p>We work with a trusted and experienced factory dedicated to high-quality pet products. From material selection to production and packaging, every step is carefully managed to ensure safety, durability and reliability.</p></div><img className="factory-paw" src={assets.contactDecorations.paw} width="160" height="160" alt="" aria-hidden="true" /></div><div className="factory-grid">{assets.factoryImages.map((image) => <img key={image.src} src={image.src} width={image.width} height={image.height} alt={image.alt} loading="lazy" />)}</div></div>
      </section>
      <section className="section contact-info-section">
        <div className="container contact-info-grid"><div><div className="contact-heading-lockup"><img src={assets.contactSectionIcons.contact} width="70" height="58" alt="" aria-hidden="true" /><h2>Contact Us</h2></div>{(siteConfig.businessEmail || siteConfig.phone || siteConfig.wechat || siteConfig.whatsapp || siteConfig.companyAddress) && <dl className="contact-list">{siteConfig.businessEmail && <div><img src={assets.contactChannelIcons.email} alt="" aria-hidden="true" /><dt>Email</dt><dd>{siteConfig.businessEmail}</dd></div>}{siteConfig.phone && <div><img src={assets.contactChannelIcons.phone} alt="" aria-hidden="true" /><dt>Phone</dt><dd>{siteConfig.phone}</dd></div>}{siteConfig.wechat && <div><img src={assets.contactChannelIcons.wechat} alt="" aria-hidden="true" /><dt>WeChat</dt><dd>{siteConfig.wechat}</dd></div>}{siteConfig.whatsapp && <div><img src={assets.contactChannelIcons.whatsapp} alt="" aria-hidden="true" /><dt>WhatsApp</dt><dd>{siteConfig.whatsapp}</dd></div>}{siteConfig.companyAddress && <div><img src={assets.contactChannelIcons.address} alt="" aria-hidden="true" /><dt>Address</dt><dd>{siteConfig.companyAddress}</dd></div>}</dl>}</div><div className="contact-art"><img className="contact-stamp" src={assets.contactDecorations.stamp} width="237" height="111" alt="" aria-hidden="true" /><img className="contact-envelope" src={assets.contactDecorations.envelope} width="364" height="234" alt="" aria-hidden="true" /></div></div>
      </section>
    </>
  )
}
