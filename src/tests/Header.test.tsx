import { fireEvent, render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Header from '../components/Header'

describe('Header', () => {
  it('provides native links to all active homepage sections', () => {
    render(<Header />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
    for (const section of ['Music', 'Videos', 'About', 'Studio', 'Contact']) {
      expect(screen.getByRole('link', { name: section })).toHaveAttribute('href', `#${section.toLowerCase()}`)
    }
    expect(screen.getByRole('link', { name: 'Jackson Yandell — Home' })).toHaveAttribute('href', '/')
  })

  it('shows the brand mark and visible name in the home link', () => {
    render(<Header />)
    const home = screen.getByRole('link', { name: 'Jackson Yandell — Home' })
    expect(home).toHaveTextContent('Jackson Yandell')
    expect(home.querySelector('img')).toHaveAttribute('src', expect.stringContaining('JacksonYandellLogo.webp'))
  })

  it('links to homepage sections from detail pages', () => {
    render(<Header home={false} />)
    expect(screen.getByRole('link', { name: 'Music' })).toHaveAttribute('href', '/#music')
  })

  it('closes mobile navigation by link or Escape and returns focus after Escape', () => {
    render(<Header />)
    const menu = screen.getByLabelText('Toggle navigation')
    fireEvent.click(menu)
    expect(menu).toHaveAttribute('aria-expanded', 'true')
    fireEvent.click(screen.getByRole('link', { name: 'Music' }))
    expect(menu).toHaveAttribute('aria-expanded', 'false')
    fireEvent.click(menu)
    fireEvent.keyDown(screen.getByRole('link', { name: 'Videos' }), { key: 'Escape' })
    expect(menu).toHaveAttribute('aria-expanded', 'false')
    expect(menu).toHaveFocus()
  })
})
