import { svgForCategory } from '../data/categories'
import { img, placeholder } from '../utils/Images'

// Fallback chain for a product image:
// 1. the client's photo (public/image/product-<id>.*, converted to WebP at build)
// 2. the on-brand category placeholder SVG, if the photo is missing or fails
export function imageChain(product) {
  return [product.image && img(product.image), placeholder(svgForCategory(product.category))].filter(Boolean)
}

// onError handler that walks the chain to the next available source.
export function fallbackOnError(chain) {
  return (e) => {
    const next = Number(e.currentTarget.dataset.fb || 0) + 1
    if (next < chain.length) {
      e.currentTarget.dataset.fb = String(next)
      e.currentTarget.removeAttribute('srcset')
      e.currentTarget.src = chain[next]
    }
  }
}
