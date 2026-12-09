import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync, readdirSync, rmSync } from 'node:fs'
import { resolve } from 'node:path'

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

// Client guides (e.g. public/videos/README.md) are for the repo, not the site.
// Vite copies everything in public/, so remove any README.md from the build.
function stripReadmes() {
  return {
    name: 'strip-readmes',
    closeBundle() {
      const out = resolve(__dirname, 'dist')
      for (const file of readdirSync(out, { recursive: true })) {
        if (file.split(/[\\/]/).pop() === 'README.md') rmSync(resolve(out, file))
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), spaFallback(), stripReadmes()],
  base: '/omar-berfun/',
})
