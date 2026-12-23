import { beforeEach, describe, expect, it, vi } from 'vitest'
import { scrollToSection } from './scrollToSection'

describe('scrollToSection', () => {
  beforeEach(() => {
    document.body.innerHTML = '<section id="projects"></section>'
  })

  it('scrolls the section into view and puts its #id in the address bar', () => {
    const scroll = vi.spyOn(document.getElementById('projects'), 'scrollIntoView')

    expect(scrollToSection('projects')).toBe(true)
    expect(scroll).toHaveBeenCalledOnce()
    expect(window.location.hash).toBe('#projects')
  })

  it('leaves the CSS to choose smooth or instant scrolling', () => {
    const scroll = vi.spyOn(document.getElementById('projects'), 'scrollIntoView')

    scrollToSection('projects')
    expect(scroll).toHaveBeenCalledWith()
  })

  it('adds one history entry, not a second one for the same section', () => {
    const push = vi.spyOn(window.history, 'pushState')

    scrollToSection('projects')
    scrollToSection('projects')
    expect(push).toHaveBeenCalledOnce()
  })

  it('does nothing for a section that is not on the page', () => {
    const push = vi.spyOn(window.history, 'pushState')

    expect(scrollToSection('missing')).toBe(false)
    expect(push).not.toHaveBeenCalled()
    expect(window.location.hash).toBe('')
  })
})
