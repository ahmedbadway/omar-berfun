import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { categories } from '../data/categories'

export default function CategoryTabs({ active, onChange }) {
  const { t } = useTranslation()

  return (
    <div className="flex flex-wrap justify-center gap-2.5">
      {categories.map((cat) => {
        const isActive = active === cat.id
        return (
          <button
            key={cat.id}
            type="button"
            onClick={() => onChange(cat.id)}
            className="relative rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors"
            style={{
              color: isActive ? 'var(--on-pill)' : 'var(--text)',
            }}
          >
            {isActive && (
              <motion.span
                layoutId="tab-pill"
                className="absolute inset-0 rounded-full"
                style={{ background: 'var(--pill)' }}
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative z-10">{t(`shop.${cat.id}`)}</span>
          </button>
        )
      })}
    </div>
  )
}
