import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'
import { applyTheme, currentTheme } from '../lib/Theme'

// A half-filled disc that turns over on switch: the filled half is the current
// theme. Same outlined pill language as the language switch next to it.
export default function ThemeToggle() {
  const { t } = useTranslation()
  const [theme, setTheme] = useState(currentTheme)
  const next = theme === 'dark' ? 'light' : 'dark'

  const toggle = () => {
    applyTheme(next)
    setTheme(next)
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t(next === 'light' ? 'nav.themeToLight' : 'nav.themeToDark')}
      className="flex h-[26px] w-[26px] items-center justify-center rounded-full border transition-transform hover:scale-110"
      style={{ color: 'var(--text-strong)', borderColor: 'var(--line-strong)' }}
    >
      <motion.svg
        width="12"
        height="12"
        viewBox="0 0 12 12"
        aria-hidden="true"
        animate={{ rotate: theme === 'dark' ? 0 : 180 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      >
        <circle cx="6" cy="6" r="5.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M6 0.75 A5.25 5.25 0 0 1 6 11.25 Z" fill="currentColor" />
      </motion.svg>
    </button>
  )
}
