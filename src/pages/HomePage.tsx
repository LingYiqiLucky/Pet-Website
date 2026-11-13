import { Link } from 'react-router'
import { assets } from '../config/assets'
import { ProductCard } from '../components/ProductCard'
import { SectionHeading } from '../components/SectionHeading'
import { Seo } from '../components/Seo'
import { categories, products } from '../data/products'

export function HomePage() {
  return (
    <>
      <Seo title="Original Pet Products & Accessories" description="Meet BOBOTale, an original pet products and accessories brand shaped around warm, thoughtful everyday living." />
      <section className="home-hero">
        <picture>
          <source srcSet={assets.homeHero.variants[0].src} type={assets.homeHero.variants[0].type} />
          <img src={assets.homeHero.src} width={assets.homeHero.width} height={assets.homeHero.height} alt={assets.homeHero.alt} fetchPriority="high" />
        </picture>
        <div className="container hero-content">
          <p className="eyebrow">Original pet products &amp; accessories</p>
          <h1>Every tale begins with thoughtful design.</h1>
          <p>BOBOTale is creating a warm, playful world of original products for pets and the people who share life with them.</p>
          <div className="button-row">
            <Link className="button primary" to="/products">Explore products</Link>
            <Link className="button secondary" to="/our-story">Our story</Link>
          </div>
        </div>
      </section>

      <section className="section intro-section">
        <div className="container narrow center-text">
          <p className="eyebrow">A thoughtful beginning</p>
          <h2>Pet essentials with warmth, purpose and personality.</h2>
          <p className="lead">BOBOTale focuses on original pet product ideas made for everyday companionship. Verified product details will be added as each collection is confirmed.</p>
        </div>
      </section>

      <section className="section categories-section" aria-labelledby="categories-title">
        <div className="container">
          <SectionHeading eyebrow="Browse the direction" title="Product categories" description="These category areas are prepared for the first confirmed BOBOTale collection." />
          <div className="category-grid">
            {categories.filter((category) => category.id !== 'all').map((category, index) => (
              <Link key={category.id} className="category-card" to={`/products?category=${category.id}`}>
                <span className="category-number" aria-hidden="true">0{index + 1}</span>
                <h3>{category.label}</h3>
                <p>Collection details coming soon.</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section featured-section">
        <div className="container">
          <SectionHeading eyebrow="First look" title="Featured collection preview" description="The cards below show the maintainable product structure. Names, images and specifications await confirmation." />
          <div className="product-grid">
            {products.map((product) => <ProductCard key={product.slug} product={product} />)}
          </div>
        </div>
      </section>

      <section className="section story-section">
        <div className="container split-layout">
          <div className="story-image-wrap">
            <picture>
              <source srcSet={assets.storyIllustration.variants[0].src} type={assets.storyIllustration.variants[0].type} />
              <img src={assets.storyIllustration.src} width={assets.storyIllustration.width} height={assets.storyIllustration.height} alt={assets.storyIllustration.alt} loading="lazy" />
            </picture>
          </div>
          <div className="story-copy">
            <p className="eyebrow">Our story</p>
            <h2>A brand story still being written.</h2>
            <p>BOBOTale began with a love for pets and an interest in original product design. The full story of Bobo, the brand's origin and its design philosophy will be published after the narrative is confirmed.</p>
            <Link className="button secondary" to="/our-story">Read our story</Link>
          </div>
        </div>
      </section>

      <section className="contact-cta">
        <div className="container cta-inner">
          <div>
            <p className="eyebrow">Start a conversation</p>
            <h2>Interested in BOBOTale?</h2>
            <p>Business contact details and inquiry services are being prepared.</p>
          </div>
          <Link className="button light" to="/contact">Contact us</Link>
        </div>
      </section>
    </>
  )
}
