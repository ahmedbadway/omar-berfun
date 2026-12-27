import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync, mkdirSync, readdirSync, rmSync } from 'node:fs'
import { resolve } from 'node:path'
import { config } from './src/data/Config.js'
import { products } from './src/data/products.js'

// GitHub Pages only knows files on disk. Every app route gets its own copy of
// index.html (shop/index.html, product/<id>/index.html, ...) so direct links and
// refreshes return 200 instead of 404. 404.html still catches unknown paths.
function spaRoutes() {
  return {
    name: 'spa-routes',
    closeBundle() {
      const out = resolve(__dirname, 'dist')
      const index = resolve(out, 'index.html')
      const routes = ['shop', 'cart', ...products.map((p) => `product/${p.id}`)]
      for (const route of routes) {
        mkdirSync(resolve(out, route), { recursive: true })
        copyFileSync(index, resolve(out, route, 'index.html'))
      }
      copyFileSync(index, resolve(out, '404.html'))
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
  plugins: [react(), spaRoutes(), stripRepoOnlyFiles(), defaultTheme()],
  build: {
    // Vite 7 only targets iOS 16 and up by default. Keep the Vite 5 list so older
    // iPhones still open the site.
    target: ['es2020', 'edge88', 'firefox78', 'chrome87', 'safari14'],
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
