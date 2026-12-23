import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Navbar from './Navbar'

const menuLinks = [
  ['About', 'about'],
  ['Experience', 'experience'],
  ['Projects', 'projects'],
  ['Skills', 'skills'],
  ['Services', 'services'],
  ['Education', 'education'],
  ['Contact', 'contact'],
]

/** The navbar on a page that has every section it links to. */
function renderPage() {
  const user = userEvent.setup()
  render(
    <>
      <Navbar />
      <main>
        {['home', ...menuLinks.map(([, id]) => id)].map((id) => (
          <section key={id} id={id} />
        ))}
      </main>
    </>,
  )
  return { user }
}

const menuButton = () => screen.getByRole('button', { name: /open menu|close menu/i })
const mobileMenu = () => screen.queryByRole('navigation', { name: 'Mobile' })

async function openMenu(user) {
  await user.click(screen.getByRole('button', { name: 'Open menu' }))
  return screen.getByRole('navigation', { name: 'Mobile' })
}

describe('Navbar mobile menu', () => {
  it('starts closed', () => {
    renderPage()

    expect(mobileMenu()).toBeNull()
    expect(menuButton().getAttribute('aria-expanded')).toBe('false')
  })

  it('opens with a link to every section, in page order', async () => {
    const { user } = renderPage()

    const menu = await openMenu(user)
    const links = within(menu).getAllByRole('link')
    expect(links.map((a) => [a.textContent, a.getAttribute('href')])).toEqual(
      menuLinks.map(([label, id]) => [label, `#${id}`]),
    )
    expect(menuButton().getAttribute('aria-label')).toBe('Close menu')
    expect(menuButton().getAttribute('aria-expanded')).toBe('true')
  })

  it('closes again with the close button, without scrolling anywhere', async () => {
    const { user } = renderPage()
    const scroll = vi.spyOn(Element.prototype, 'scrollIntoView')

    await openMenu(user)
    await user.click(screen.getByRole('button', { name: 'Close menu' }))

    await waitFor(() => expect(mobileMenu()).toBeNull())
    expect(scroll).not.toHaveBeenCalled()
    expect(window.location.hash).toBe('')
  })

  it.each(menuLinks)('tapping "%s" closes the menu and scrolls to #%s', async (label, id) => {
    const { user } = renderPage()
    const scroll = vi.spyOn(document.getElementById(id), 'scrollIntoView')

    const menu = await openMenu(user)
    await user.click(within(menu).getByRole('link', { name: label }))

    await waitFor(() => expect(mobileMenu()).toBeNull())
    await waitFor(() => expect(scroll).toHaveBeenCalledOnce())
    expect(window.location.hash).toBe(`#${id}`)
    expect(menuButton().getAttribute('aria-expanded')).toBe('false')
  })

  // The bug: the menu's close animation put the page's scroll back to where it was, so the jump
  // never happened. The scroll must start only once that animation has ended.
  it('waits until the close animation has ended before it scrolls', async () => {
    const { user } = renderPage()
    const scroll = vi.spyOn(document.getElementById('projects'), 'scrollIntoView')
    let menuOpacityWhenScrolling = null
    scroll.mockImplementation(() => {
      const menu = mobileMenu()
      menuOpacityWhenScrolling = menu ? menu.style.opacity : 'removed'
    })

    const menu = await openMenu(user)
    fireEvent.click(within(menu).getByRole('link', { name: 'Projects' }), { button: 0 })
    expect(scroll).not.toHaveBeenCalled() // not in the tap itself

    await waitFor(() => expect(scroll).toHaveBeenCalledOnce())
    expect(['0', 'removed']).toContain(menuOpacityWhenScrolling) // menu fully faded out
  })

  it("stops the browser's own jump, which the closing menu would cancel", async () => {
    const { user } = renderPage()

    const menu = await openMenu(user)
    const link = within(menu).getByRole('link', { name: 'Skills' })
    const allowed = fireEvent.click(link, { button: 0 })

    expect(allowed).toBe(false)
  })

  it('leaves Ctrl-click to the browser (open in a new tab)', async () => {
    const { user } = renderPage()
    const scroll = vi.spyOn(Element.prototype, 'scrollIntoView')

    const menu = await openMenu(user)
    const allowed = fireEvent.click(within(menu).getByRole('link', { name: 'Skills' }), { ctrlKey: true })

    expect(allowed).toBe(true)
    expect(mobileMenu()).not.toBeNull()
    expect(scroll).not.toHaveBeenCalled()
  })
})
