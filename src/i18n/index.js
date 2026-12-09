import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './en'
import ar from './ar'
import { config } from '../data/Config'

const STORAGE_KEY = 'elo-lang'
const SUPPORTED = ['ar', 'en']

// First visit uses the client's default; after that the visitor's own choice.
function initialLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (SUPPORTED.includes(saved)) return saved
  } catch {
    // Storage blocked (private mode): fall through to the default.
  }
  return SUPPORTED.includes(config.defaultLanguage) ? config.defaultLanguage : 'en'
}

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ar: { translation: ar },
  },
  lng: initialLanguage(),
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})

// Keep <html> dir/lang and the document font in sync with the active language.
export function applyLanguageSideEffects(lng) {
  const isAr = lng === 'ar'
  document.documentElement.dir = isAr ? 'rtl' : 'ltr'
  document.documentElement.lang = isAr ? 'ar' : 'en'
  document.body.style.fontFamily = isAr ? 'var(--font-ar)' : 'var(--font-en)'
  document.title = i18n.t('meta.title')
  const description = i18n.t('meta.description')
  for (const sel of ['meta[name="description"]', 'meta[property="og:description"]']) {
    document.querySelector(sel)?.setAttribute('content', description)
  }
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', i18n.t('meta.title'))
  document.querySelector('meta[property="og:locale"]')?.setAttribute('content', isAr ? 'ar_KW' : 'en_US')
  try {
    localStorage.setItem(STORAGE_KEY, lng)
  } catch {
    // Storage blocked: the choice just is not remembered.
  }
}

applyLanguageSideEffects(i18n.language)
i18n.on('languageChanged', applyLanguageSideEffects)

// Quick blur-out → blur-in on the whole app when the language changes.
i18n.on('languageChanged', () => {
  const el = document.getElementById('root')
  if (!el) return
  el.classList.remove('lang-switch')
  void el.offsetWidth // force reflow so the animation restarts
  el.classList.add('lang-switch')
  setTimeout(() => el.classList.remove('lang-switch'), 350)
})

export default i18n
