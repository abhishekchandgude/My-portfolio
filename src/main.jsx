import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Fonts are bundled with the site (no Google Fonts request): faster, private, CSP-friendly.
import '@fontsource-variable/inter'
import '@fontsource/jetbrains-mono/400.css'
import '@fontsource/jetbrains-mono/500.css'
import './index.css'
import App from './App.jsx'

// The build puts a plain-HTML copy of the page here for search engines (scripts/prerender.mjs).
// Clear it and let React draw the page.
const root = document.getElementById('root')
if (root.hasAttribute('data-prerendered')) {
  root.replaceChildren()
  root.removeAttribute('data-prerendered')
}

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
