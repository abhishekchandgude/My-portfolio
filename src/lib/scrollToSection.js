/** Scrolls to a section and puts its #id in the address bar. Returns false if there is no such section. */
export function scrollToSection(id) {
  const el = document.getElementById(id)
  if (!el) return false
  // No behavior given, so the CSS decides: smooth, or instant when the visitor asks for reduced motion.
  el.scrollIntoView()
  if (window.location.hash !== `#${id}`) window.history.pushState(null, '', `#${id}`)
  return true
}
