import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import VideosSection from '../components/VideosSection'

const DEATH_PERCEPTION_URL = 'https://www.youtube.com/watch?v=JHPovC2WNhU'

describe('VideosSection', () => {
  it('renders the videos section', () => {
    render(<VideosSection />)
    expect(screen.getByRole('region', { name: /videos/i })).toBeInTheDocument()
  })

  it('renders the Videos heading', () => {
    render(<VideosSection />)
    expect(screen.getByRole('heading', { name: /videos/i })).toBeInTheDocument()
  })

  it('renders Death Perception video card', () => {
    render(<VideosSection />)
    expect(screen.getByText(/death perception/i)).toBeInTheDocument()
  })

  it('Death Perception video card links to the official YouTube URL', () => {
    render(<VideosSection />)
    const link = screen.getByRole('link', { name: /death perception/i })
    expect(link).toHaveAttribute('href', DEATH_PERCEPTION_URL)
  })

  it('Death Perception video link opens in a new tab', () => {
    render(<VideosSection />)
    const link = screen.getByRole('link', { name: /death perception/i })
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('Death Perception video card renders a thumbnail image', () => {
    const { container } = render(<VideosSection />)
    const dpCard = container.querySelectorAll('.video-card')[1]
    expect(dpCard?.querySelector('img')).toBeInTheDocument()
  })

  it('Death Perception thumbnail has descriptive alt text', () => {
    const { container } = render(<VideosSection />)
    const dpCard = container.querySelectorAll('.video-card')[1]
    const img = dpCard?.querySelector('img')
    expect(img).toBeInTheDocument()
    const alt = img?.getAttribute('alt') ?? ''
    expect(alt.length).toBeGreaterThan(0)
    expect(alt).toMatch(/death perception/i)
  })

  it('Death Perception thumbnail is top-framed to keep the title visible', () => {
    const { container } = render(<VideosSection />)
    const dpCard = container.querySelectorAll('.video-card')[1]
    const img = dpCard?.querySelector('img')
    expect(img).toHaveClass('video-thumbnail-img--top')
  })

  it('Death Perception card has a play button overlay', () => {
    const { container } = render(<VideosSection />)
    const dpCard = container.querySelectorAll('.video-card')[1]
    expect(dpCard?.querySelector('.video-play-btn')).toBeInTheDocument()
  })
})
