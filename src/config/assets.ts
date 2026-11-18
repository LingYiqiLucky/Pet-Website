import manifest from '../../config/assets.json'

export const assets = {
  logo: {
    src: manifest['brand.logo'].src,
    width: manifest['brand.logo'].width,
    height: manifest['brand.logo'].height,
    alt: manifest['brand.logo'].alt,
  },
  homeHero: {
    src: manifest['home.hero'].src,
    width: manifest['home.hero'].width,
    height: manifest['home.hero'].height,
    alt: manifest['home.hero'].alt,
    variants: manifest['home.hero'].variants,
  },
  storyIllustration: {
    src: manifest['home.story'].src,
    width: manifest['home.story'].width,
    height: manifest['home.story'].height,
    alt: manifest['home.story'].alt,
    variants: manifest['home.story'].variants,
  },
  ourStoryIllustration: {
    src: manifest['our-story.illustration'].src,
    width: manifest['our-story.illustration'].width,
    height: manifest['our-story.illustration'].height,
    alt: manifest['our-story.illustration'].alt,
    variants: manifest['our-story.illustration'].variants,
  },
  categoryIcons: {
    toys: manifest['categories.pet-toys'].src,
    feeding: manifest['categories.feeding'].src,
    living: manifest['categories.pet-living'].src,
    accessories: manifest['categories.accessories'].src,
    'sustainable-choice': manifest['categories.sustainable-choice'].src,
  },
  heroTitleWave: {
    src: manifest['home.hero.title-wave'].src,
    width: manifest['home.hero.title-wave'].width,
    height: manifest['home.hero.title-wave'].height,
  },
  heroTitleHeart: {
    src: manifest['home.hero.title-heart'].src,
    width: manifest['home.hero.title-heart'].width,
    height: manifest['home.hero.title-heart'].height,
  },
  storyPawPrints: {
    src: manifest['home.story.paw-prints'].src,
    width: manifest['home.story.paw-prints'].width,
    height: manifest['home.story.paw-prints'].height,
  },
  productsBanner: {
    src: manifest['products.banner'].src,
    width: manifest['products.banner'].width,
    height: manifest['products.banner'].height,
    alt: manifest['products.banner'].alt,
  },
  productPlaceholders: {
    one: manifest['products.placeholder-1'].src,
    two: manifest['products.placeholder-2'].src,
    three: manifest['products.placeholder-3'].src,
    four: manifest['products.placeholder-4'].src,
  },
} as const
