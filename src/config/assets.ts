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
} as const
