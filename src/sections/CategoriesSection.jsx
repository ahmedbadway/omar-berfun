import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { categories } from '../data/categories'

const MAX_TILT = 8

function CategoryCard({ cat }) {
  const { t } = useTranslation()
  // Normalized cursor position (-0.5 → 0.5) smoothed by a spring.
  const px = useSpring(useMotionValue(0), { stiffness: 400, damping: 25 })
  const py = useSpring(useMotionValue(0), { stiffness: 400, damping: 25 })
  const rotateY = useTransform(px, [-0.5, 0.5], [-MAX_TILT, MAX_TILT])
  const rotateX = useTransform(py, [-0.5, 0.5], [MAX_TILT, -MAX_TILT])

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - rect.left) / rect.width - 0.5)
    py.set((e.clientY - rect.top) / rect.height - 0.5)
  }
  const handleLeave = () => {
    px.set(0)
    py.set(0)
  }

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 600 }}
    >
      <Link
        to="/shop"
        className="theme-card flex items-center justify-between rounded-xl p-6"
        style={{ border: '1px solid var(--line)', background: 'var(--card)', color: 'var(--text)' }}
      >
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider md:text-base">
            {t(`shop.${cat.id}`)}
          </h3>
          <p className="mt-1 text-xs" style={{ color: 'var(--accent-ink)' }}>
            {cat.count} {cat.count === 1 ? t('categoriesMeta.product') : t('categoriesMeta.products')}
          </p>
        </div>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--accent-ink)" strokeWidth="2" aria-hidden="true" className="shrink-0 rtl:-scale-x-100">
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      </Link>
    </motion.div>
  )
}

export default function CategoriesSection() {
  const { t } = useTranslation()

  return (
    <section
      className="flex min-h-screen flex-col justify-center px-6 py-20"
      style={{ color: 'var(--text)' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="mx-auto w-full max-w-7xl"
      >
        <h2 className="mb-10 text-center text-3xl font-extrabold uppercase tracking-widest md:text-4xl">
          {t('categories.title')}
        </h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {categories.map((cat) => (
            <CategoryCard key={cat.id} cat={cat} />
          ))}
        </div>
      </motion.div>
    </section>
  )
}
