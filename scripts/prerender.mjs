// Runs after `vite build`: puts the page's text into dist/index.html, so search engines and link
// previews can read it without running JavaScript. src/main.jsx clears it and React draws the page
// as before; until then it stays hidden (index.css), so visitors see no flash.
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'

const here = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url))
const { render } = await import(pathToFileURL(here('dist-ssr/entry-server.js')).href)

// The security policy forbids inline style="" attributes (the animation library writes some),
// so they are left out; the page React draws sets its styles from JavaScript instead.
const html = render().replace(/ style="[^"]*"/g, '')

const file = here('dist/index.html')
const page = readFileSync(file, 'utf8')
const empty = '<div id="root"></div>'
if (!page.includes(empty)) throw new Error('dist/index.html has no empty <div id="root"></div>')
writeFileSync(file, page.replace(empty, () => `<div id="root" data-prerendered>${html}</div>`))
rmSync(here('dist-ssr'), { recursive: true, force: true })
console.log(`prerender: ${html.length} characters of HTML written into dist/index.html`)
