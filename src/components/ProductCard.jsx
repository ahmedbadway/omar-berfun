import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Badge from './Badge'
import { useCart } from '../hooks/useCart'
import Price from './Price'
import { imageChain, fallbackOnError } from '../lib/productImage'
import { imgSrcSet } from '../utils/Images'

export default function ProductCard({ product, index = 0 }) {
  const { addItem } = useCart()
  const { t } = useTranslation()
  const chain = imageChain(product)

  const handleAdd = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (product.inStock && product.price != null) addItem(product)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ scale: 1.02, transition: { duration: 0.2, delay: 0 } }}
      transition={{ duration: 0.5, ease: 'easeOut', delay: (index % 8) * 0.1 }}
      className="theme-card card-lift group relative flex flex-col overflow-hidden rounded-xl"
      style={{
        background: 'var(--card)',
        border: '1px solid var(--line)',
        color: 'var(--text)',
      }}
    >
      <Link to={`/product/${product.id}`} className="flex flex-1 flex-col">
        {/* Sale badge */}
        {product.onSale && (
          <div className="absolute start-3 top-3 z-10">
            <Badge variant="sale">{t('product.sale')}</Badge>
          </div>
        )}

        {/* Image */}
        <div className="relative flex aspect-square items-center justify-center p-6">
          <img
            src={chain[0]}
            srcSet={product.image ? imgSrcSet(product.image) : undefined}
            sizes="(max-width: 768px) 50vw, 25vw"
            data-fb="0"
            onError={fallbackOnError(chain)}
            alt={product.name}
            className="h-full w-auto object-contain"
            loading="lazy"
          />

          {/* Out of stock badge — centered over image */}
          {!product.inStock && (
            <div className="absolute inset-x-0 bottom-3 flex justify-center">
              <Badge variant="out">{t('product.outOfStock')}</Badge>
            </div>
          )}

          {/* Add to cart — fades in on hover */}
          {product.inStock && product.price != null && (
            <motion.button
              type="button"
              onClick={handleAdd}
              aria-label={t('product.addAria', { name: product.name })}
              initial={{ opacity: 0, y: 8 }}
              whileHover={{ scale: 1.08 }}
              className="absolute bottom-3 end-3 flex h-10 w-10 items-center justify-center rounded-full text-xl font-bold opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100"
              style={{ background: 'var(--pill)', color: 'var(--on-pill)' }}
            >
              +
            </motion.button>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-1 flex-col gap-1.5 p-4">
          <h3
            className="font-en text-sm font-bold uppercase"
            style={{ letterSpacing: '0.15em', color: 'var(--text-strong)' }}
          >
            {product.name}
          </h3>
          {/* Scent notes are English: keep them LTR so the ellipsis lands at the end */}
          <p
            dir="ltr"
            className="truncate font-en text-xs rtl:text-right"
            style={{ color: 'var(--text-muted)' }}
          >
            {product.scents.length ? product.scents.join(' · ') : ' '}
          </p>
          <div className="mt-auto flex items-baseline gap-2 pt-1">
            <Price value={product.price} className="font-en text-base font-bold" style={{ color: 'var(--accent-ink)' }} />
            {product.originalPrice != null && (
              <Price
                value={product.originalPrice}
                className="font-en text-sm line-through"
                style={{ color: 'var(--text-faint)' }}
              />
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
