import { Link } from "react-router";
import { assets } from "../config/assets";
import { ProductCard } from "../components/ProductCard";
import { SectionHeading } from "../components/SectionHeading";
import { Seo } from "../components/Seo";
import { featuredProducts, homeCategoryEntrypoints } from "../data/products";
import { homeContent } from "../data/homeContent";

export function HomePage() {
  return (
    <>
      <Seo
        title="Original Pet Products & Accessories"
        description="Meet BOBOTale, an original pet products and accessories brand shaped around warm, thoughtful everyday living."
      />
      <section className="home-hero">
        <picture>
          <source
            srcSet={assets.homeHero.variants
              .map((variant) => `${variant.src} ${variant.width}w`)
              .join(", ")}
            sizes="100vw"
            type="image/webp"
          />
          <img
            src={assets.homeHero.src}
            width={assets.homeHero.width}
            height={assets.homeHero.height}
            alt={assets.homeHero.alt}
            fetchPriority="high"
          />
        </picture>
        <div className="container hero-content">
          <p className="eyebrow">{homeContent.hero.eyebrow}</p>
          <div className="hero-title-lockup">
            <h1>
              {homeContent.hero.titleLines.map((line, index) => (
                <span className="hero-title-line" key={line}>
                  {line}
                  {index === 0 ? " " : ""}
                </span>
              ))}
            </h1>
            <img
              className="hero-title-wave"
              src={assets.heroTitleWave.src}
              width={assets.heroTitleWave.width}
              height={assets.heroTitleWave.height}
              alt=""
              aria-hidden="true"
            />
            <img
              className="hero-title-heart"
              src={assets.heroTitleHeart.src}
              width={assets.heroTitleHeart.width}
              height={assets.heroTitleHeart.height}
              alt=""
              aria-hidden="true"
            />
          </div>
          <p>{homeContent.hero.description}</p>
          <div className="button-row">
            <Link className="button primary" to="/products">
              Explore our collection <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section intro-section">
        <div className="container intro-grid">
          <div className="intro-copy">
            <p className="eyebrow">{homeContent.introduction.eyebrow}</p>
            <h2>{homeContent.introduction.title}</h2>
            <p className="lead">{homeContent.introduction.description}</p>
          </div>
          <img
            className="intro-image"
            src={assets.introductionIllustration.src}
            width={assets.introductionIllustration.width}
            height={assets.introductionIllustration.height}
            alt={assets.introductionIllustration.alt}
            loading="lazy"
          />
        </div>
      </section>

      <section className="section categories-section" aria-labelledby="categories-title">
        <div className="container">
          <SectionHeading
            title="Made for everyday pet life"
            description="Explore the product directions prepared for BOBOTale's first confirmed collection."
          />
          <div className="category-grid" aria-label="Product categories and attributes">
            {homeCategoryEntrypoints.map((entry) => (
              <Link
                key={entry.id}
                className="category-card"
                to={
                  entry.kind === "category"
                    ? `/products?category=${entry.id}`
                    : `/products?attribute=${entry.id}`
                }
              >
                <img
                  src={assets.categoryIcons[entry.id]}
                  width="512"
                  height="512"
                  alt=""
                  aria-hidden="true"
                />
                <h3>{entry.label}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section story-section">
        <div className="container split-layout">
          <div className="story-image-wrap">
            <picture>
              <source
                srcSet={assets.storyIllustration.variants
                  .map((variant) => `${variant.src} ${variant.width}w`)
                  .join(", ")}
                sizes="(max-width: 1024px) calc(100vw - 32px), 55vw"
                type="image/webp"
              />
              <img
                src={assets.storyIllustration.src}
                width={assets.storyIllustration.width}
                height={assets.storyIllustration.height}
                alt={assets.storyIllustration.alt}
                loading="lazy"
              />
            </picture>
          </div>
          <div className="story-copy">
            <p className="story-script">Our Story</p>
            <h2>{homeContent.story.title}</h2>
            <p>{homeContent.story.description}</p>
          </div>
        </div>
        <img
          className="story-paw-prints"
          src={assets.storyPawPrints.src}
          width={assets.storyPawPrints.width}
          height={assets.storyPawPrints.height}
          alt=""
          aria-hidden="true"
        />
      </section>

      <section className="section featured-section">
        <div className="container">
          <SectionHeading
            title="Featured Collection"
            description="Explore BOBOTale product directions for everyday pet life."
          />
          <div className="product-grid">
            {featuredProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="contact-cta">
        <div className="container cta-inner">
          <div>
            <p className="eyebrow">Start a conversation</p>
            <h2>Interested in BOBOTale?</h2>
            <p>Explore products, manufacturing and ways to connect with BOBOTale.</p>
          </div>
          <Link className="button light" to="/contact">
            Contact us
          </Link>
        </div>
      </section>
    </>
  );
}
