// Theme helpers. The initial theme is set by the inline script in index.html.
const STORAGE_KEY = 'elo-theme'
const THEME_COLOR = { dark: '#0a0a0a', light: '#f8f6f3' }

export const currentTheme = () =>
  document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark'

export function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme)
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme])
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // Storage blocked: the choice just is not remembered.
  }
}
