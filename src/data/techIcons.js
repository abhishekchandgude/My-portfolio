const devicon = (name, variant = 'original') =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}/${name}-${variant}.svg`

// Order matters: more specific matches first (e.g. "javascript" before "java").
const rules = [
  ['html', devicon('html5')],
  ['css', devicon('css3')],
  ['javascript', devicon('javascript')],
  ['react', devicon('react')],
  ['next', devicon('nextjs')],
  ['tailwind', devicon('tailwindcss')],
  ['bootstrap', devicon('bootstrap')],
  ['node', devicon('nodejs')],
  ['express', devicon('express')],
  ['spring', devicon('spring')],
  ['java', devicon('java')],
  ['mysql', devicon('mysql')],
  ['copilot', 'https://cdn.simpleicons.org/githubcopilot'],
  ['github', devicon('github')],
  ['git', devicon('git')],
  ['aws', devicon('amazonwebservices', 'original-wordmark')],
  ['vercel', 'https://cdn.simpleicons.org/vercel'],
  ['chatgpt', 'https://cdn.simpleicons.org/openai'],
  ['gemini', 'https://cdn.simpleicons.org/googlegemini'],
  ['claude', 'https://cdn.simpleicons.org/anthropic'],
  ['cursor', '/icons/cursor.svg'],
  ['antigravity', '/icons/antigravity.svg'],
]

export function logoForTech(tech) {
  const t = tech.toLowerCase()
  const match = rules.find(([key]) => t.includes(key))
  return match ? match[1] : null
}
