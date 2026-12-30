import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import ContactSection from '../components/ContactSection'

describe('ContactSection', () => {
  it('renders the contact section', () => {
    render(<ContactSection />)
    expect(screen.getByRole('region', { name: /contact/i })).toBeInTheDocument()
  })

  it('routes inquiries to the official contact channels', () => {
    render(<ContactSection />)
    expect(screen.getByRole('link', { name: 'Jackson Yandell on Linktree' }))
      .toHaveAttribute('href', 'https://linktr.ee/jacksonyandell')
    expect(document.querySelector('a[href^="mailto:"]')).toBeNull()
  })

  it.each([
    ['Threads', 'https://www.threads.com/@jacksonyandell'],
    ['Instagram', 'https://www.instagram.com/jacksonyandell'],
    ['TikTok', 'https://www.tiktok.com/@jackson.yandell'],
    ['YouTube', 'https://www.youtube.com/@JacksonYandell'],
    ['Facebook', 'https://www.facebook.com/JacksonYandellMusic'],
    ['X', 'https://x.com/YandellJackson'],
    ['Linktree', 'https://linktr.ee/jacksonyandell'],
  ])('links to the official %s profile', (name, url) => {
    render(<ContactSection />)
    expect(screen.getByRole('link', { name })).toHaveAttribute('href', url)
  })
})
