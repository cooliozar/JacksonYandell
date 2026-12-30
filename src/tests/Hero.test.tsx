import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Hero from '../components/Hero'
import { FEATURED_RELEASE, releasePath } from '../data/releases'

describe('Hero', () => {
  it('features The Last Night with the approved artwork and release date', () => {
    render(<Hero />)
    expect(screen.getByRole('region', { name: 'Featured release' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1, name: 'The Last Night' })).toBeInTheDocument()
    expect(screen.getByAltText('The Last Night cover artwork')).toHaveAttribute('src', '/artwork/the-last-night.jpg')
    const date = screen.getByText('December 31, 2026')
    expect(date).toHaveAttribute('datetime', '2026-12-31')
    expect(date.parentElement).toHaveTextContent(/^Coming December 31, 2026$/)
  })

  it('links to HyperFollow and the permanent release page before confirmation', () => {
    render(<Hero />)
    expect(screen.getByRole('link', { name: /pre-save/i })).toHaveAttribute(
      'href',
      'https://distrokid.com/hyperfollow/jacksonyandell/the-last-night',
    )
    expect(screen.getByRole('link', { name: 'Release details' })).toHaveAttribute('href', releasePath(FEATURED_RELEASE))
    expect(screen.queryByText(/out now/i)).not.toBeInTheDocument()
  })

  it('shows the verified release-specific destination when availability is confirmed', () => {
    const url = 'https://music.apple.com/us/album/the-last-night-single/6846916913'
    render(
      <Hero release={{
        ...FEATURED_RELEASE,
        publication: {
          status: 'released',
          availabilityVerifiedOn: '2026-12-31',
          links: [{ name: 'Apple Music', url }],
        },
      }} />,
    )
    expect(screen.getByText(/out now/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Apple Music' })).toHaveAttribute('href', url)
    expect(screen.queryByRole('link', { name: /pre-save/i })).not.toBeInTheDocument()
  })

  it('preserves the logo, atmosphere, and animated clock ring', () => {
    const { container } = render(<Hero />)
    expect(screen.getByAltText('Jackson Yandell Logo')).toBeInTheDocument()
    expect(screen.getByTestId('time-ring')).toBeInTheDocument()
    expect(container.querySelector('.hero-atmosphere .hero-fog-1')).toBeInTheDocument()
    expect(container.querySelector('.hero-atmosphere .hero-fog-2')).toBeInTheDocument()
  })
})
