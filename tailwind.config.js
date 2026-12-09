/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  // Theme is set by data-theme on <html> (see index.html and src/lib/Theme.js).
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        page: 'var(--page)',
        text: 'var(--text)',
        'text-strong': 'var(--text-strong)',
        'text-muted': 'var(--text-muted)',
        accent: 'var(--accent)',
        'accent-ink': 'var(--accent-ink)',
        surface: 'var(--surface)',
        'surface-2': 'var(--surface-2)',
        border: 'var(--border)',
        line: 'var(--line)',
        sale: 'var(--sale)',
        'out-of-stock': 'var(--out-of-stock)',
      },
      fontFamily: {
        ar: 'var(--font-ar)',
        en: 'var(--font-en)',
      },
    },
  },
  plugins: [],
}
