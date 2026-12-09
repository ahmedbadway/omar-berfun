import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync, readdirSync, rmSync } from 'node:fs'
import { resolve } from 'node:path'
import { config } from './src/data/Config.js'

// GitHub Pages serves 404.html for any path it can't find on disk.
// Copying the built index.html to 404.html makes client-side routes
// (e.g. /omar-berfun/shop) and page refreshes load the SPA instead of GitHub's 404.
function spaFallback() {
  return {
    name: 'spa-404-fallback',
    closeBundle() {
      const out = resolve(__dirname, 'dist')
      copyFileSync(resolve(out, 'index.html'), resolve(out, '404.html'))
    },
  }
}

// Vite copies everything in public/. Two things there are for the repo, not the site:
// - README.md guides for the client (public/image/README.md)
// - public/image/ originals: the site only loads the WebP copies in img/
function stripRepoOnlyFiles() {
  return {
    name: 'strip-repo-only-files',
    closeBundle() {
      const out = resolve(__dirname, 'dist')
      rmSync(resolve(out, 'image'), { recursive: true, force: true })
      for (const file of readdirSync(out, { recursive: true })) {
        if (file.split(/[\\/]/).pop() === 'README.md') rmSync(resolve(out, file))
      }
    },
  }
}

// Fills the first-visit theme in index.html's inline no-flash script from Config.js.
function defaultTheme() {
  return {
    name: 'default-theme',
    transformIndexHtml: (html) => html.replaceAll('__DEFAULT_THEME__', config.defaultTheme || 'dark'),
  }
}

export default defineConfig({
  plugins: [react(), spaFallback(), stripRepoOnlyFiles(), defaultTheme()],
  build: {
    rollupOptions: {
      output: {
        // Split big libraries into their own cached files (keeps every file under 250 KB).
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          motion: ['motion/react'],
          i18n: ['i18next', 'react-i18next'],
        },
      },
    },
  },
  base: '/omar-berfun/',
})
