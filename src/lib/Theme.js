// Theme helpers. The initial theme is set by the inline script in index.html.
const STORAGE_KEY = 'elo-theme'

export const currentTheme = () =>
  document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark'

export function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme)
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // Storage blocked: the choice just is not remembered.
  }
}
