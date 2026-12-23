// Sets the colour theme before the page paints, so there is no dark/light flash.
// A classic script from this site, because the Content-Security-Policy forbids inline scripts.
(function () {
  var theme = 'dark'
  try {
    var saved = localStorage.getItem('theme')
    if (saved === 'light' || saved === 'dark') theme = saved
    else if (window.matchMedia('(prefers-color-scheme: light)').matches) theme = 'light'
  } catch {
    /* storage blocked: use the default */
  }
  document.documentElement.dataset.theme = theme
  var meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', theme === 'light' ? '#f5f6fb' : '#070812')
})()
