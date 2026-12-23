// Renders the page to plain HTML at build time (see scripts/prerender.mjs), so search engines and
// link previews can read the text without running JavaScript.
import { renderToString } from 'react-dom/server'
import App from './App.jsx'

export function render() {
  return renderToString(<App />)
}
