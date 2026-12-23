import { readFileSync } from 'node:fs'
import process from 'node:process'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/** The "/*" block of public/_headers, so `npm run preview` serves the production security headers. */
function productionHeaders() {
  const headers = {}
  let inGlobal = false
  for (const line of readFileSync(new URL('./public/_headers', import.meta.url), 'utf8').split(/\r?\n/)) {
    if (!line.trim() || line.trimStart().startsWith('#')) continue
    if (!/^\s/.test(line)) {
      inGlobal = line.trim() === '/*'
      continue
    }
    const i = line.indexOf(':')
    if (inGlobal && i > 0) headers[line.slice(0, i).trim()] = line.slice(i + 1).trim()
  }
  return headers
}

/**
 * Share cards (LinkedIn, WhatsApp) need full web addresses, so %SITE_URL% in index.html is filled in at build time:
 * SITE_URL if set, else the address Vercel gives the project. With neither, links stay relative and og:url is left out.
 */
function siteUrl() {
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
  const url = (process.env.SITE_URL || (vercel ? `https://${vercel}` : '')).replace(/\/+$/, '')
  return {
    name: 'site-url',
    transformIndexHtml(html) {
      if (!url) html = html.replace(/^.*property="og:url".*\r?\n/m, '')
      return html.replaceAll('%SITE_URL%', url)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), siteUrl()],
  preview: { headers: productionHeaders() },
  // Unit tests (npm test): React components in a simulated browser.
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.js'],
    include: ['src/**/*.test.{js,jsx}'],
  },
})
