import { Link } from 'react-router'
import { assets } from '../config/assets'
import { PageHero } from '../components/PageHero'
import { Seo } from '../components/Seo'

export function OurStoryPage() {
  return (
    <>
      <Seo title="Our Story" description="Learn about the direction behind BOBOTale and its original approach to pet products and accessories." />
      <PageHero eyebrow="Our story" title="A little tale with a big heart" description="The BOBOTale story is being prepared with care. This page clearly separates the confirmed brand direction from details that still need approval." />
      <section className="section">
        <div className="container split-layout story-page-split">
          <div className="story-image-wrap">
            <picture>
              <source srcSet={assets.storyIllustration.variants.map((variant) => `${variant.src} ${variant.width}w`).join(', ')} sizes="(max-width: 1024px) calc(100vw - 32px), 55vw" type="image/webp" />
              <img src={assets.storyIllustration.src} width={assets.storyIllustration.width} height={assets.storyIllustration.height} alt={assets.storyIllustration.alt} />
            </picture>
          </div>
          <div className="story-copy">
            <p className="story-script">The beginning</p>
            <h2>Meet Bobo — story details coming soon</h2>
            <p>BOBOTale is an original pet products and accessories brand for the overseas market. Its visual world is warm, natural and playful.</p>
            <div className="editorial-note">
              <strong>Story placeholder</strong>
              <p>Bobo's personal story, the brand's founding moment and the complete English narrative will appear here after approval by the brand owner.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section values-section">
        <div className="container">
          <div className="section-heading"><p className="eyebrow">Design direction</p><h2>What guides the brand</h2></div>
          <div className="values-grid">
            <article><span>01</span><h3>Original thinking</h3><p>Developing a distinct visual language and product direction for BOBOTale.</p></article>
            <article><span>02</span><h3>Everyday companionship</h3><p>Keeping pets and shared daily life at the center of the design conversation.</p></article>
            <article><span>03</span><h3>Clear, honest details</h3><p>Publishing materials, sizes and customization information only after confirmation.</p></article>
          </div>
        </div>
      </section>
      <section className="section center-text">
        <div className="container narrow story-next-step">
          <p className="eyebrow">Continue exploring</p>
          <h2>See the collection structure</h2>
          <p>The product area is ready for the first verified BOBOTale products.</p>
          <Link className="button primary" to="/products">View products</Link>
        </div>
      </section>
    </>
  )
}
