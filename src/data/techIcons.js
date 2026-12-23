// Logos are stored in /public/icons (no outside CDN): faster, private, and allowed by the strict CSP.
const icon = (name) => `/icons/tech/${name}.svg`

// Order matters: more specific matches first (e.g. "javascript" before "java", "tailwind" before "css").
const rules = [
  ['html', icon('html')],
  ['tailwind', icon('tailwind')],
  ['css', icon('css')],
  ['typescript', icon('typescript')],
  ['javascript', icon('javascript')],
  ['react', icon('react')],
  ['next', icon('next')],
  ['angular', icon('angular')],
  ['redux', icon('redux')],
  ['bootstrap', icon('bootstrap')],
  ['node', icon('node')],
  ['express', icon('express')],
  ['fastapi', icon('fastapi')],
  ['django', icon('django')],
  ['flask', icon('flask')],
  ['sqlalchemy', icon('sqlalchemy')],
  ['pytest', icon('pytest')],
  ['pandas', icon('pandas')],
  ['numpy', icon('numpy')],
  ['python', icon('python')],
  ['spring', icon('spring')],
  ['java', icon('java')],
  ['mysql', icon('mysql')],
  ['postgres', icon('postgresql')],
  ['docker', icon('docker')],
  ['jira', icon('jira')],
  ['postman', icon('postman')],
  ['copilot', icon('copilot')],
  ['github', icon('github')],
  ['git', icon('git')],
  ['aws', icon('aws')],
  ['vercel', icon('vercel')],
  ['gemini', icon('gemini')],
  ['claude', icon('claude')],
  ['cursor', '/icons/cursor.svg'],
  ['antigravity', '/icons/antigravity.svg'],
]

export function logoForTech(tech) {
  const t = tech.toLowerCase()
  const match = rules.find(([key]) => t.includes(key))
  return match ? match[1] : null
}
