import { render, screen, within } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import MusicSection from '../components/MusicSection'
import StudioSection from '../components/StudioSection'
import ReleasePage from '../components/ReleasePage'
import { DISCOGRAPHY, FEATURED_RELEASE, RELEASES, releasePath } from '../data/releases'

describe('Music section', () => {
  it('lists all nine published singles with official artwork and permanent detail links', () => {
    const { container } = render(<MusicSection />)
    const catalog = within(screen.getByRole('region', { name: 'Discography' }))
    expect(container.querySelectorAll('.album-card img')).toHaveLength(9)
    for (const release of DISCOGRAPHY) {
      expect(catalog.getByRole('link', { name: new RegExp(release.title.split(' (')[0].replace('?', '\\?'), 'i') }))
        .toHaveAttribute('href', releasePath(release))
    }
    for (const release of DISCOGRAPHY) {
      expect(catalog.getByRole('link', { name: (name) => name.startsWith(release.title) }).querySelector('img'))
        .toHaveAttribute('src', release.artwork.src)
    }
    expect(catalog.queryByText('King Nightmare')).not.toBeInTheDocument()
  })

  it('orders recordings by newest release date', () => {
    render(<MusicSection />)
    const headings = screen.getAllByRole('heading', { level: 3 }).map((item) => item.textContent)
    expect(headings.slice(0, 9)).toEqual([
      'The Last Night', 'We Are One', 'Death Perception (feat. Paul Renna)', 'One More Hello', 'Smoke',
      'High Tide', 'What Do You Know? (GnL)', 'Hide Away', "King's Horses",
    ])
  })

  it('provides the verified artist streaming destinations', () => {
    render(<MusicSection />)
    expect(screen.getByRole('link', { name: 'Spotify' })).toHaveAttribute('href', 'https://open.spotify.com/artist/1mIPstqsyaiH144ohKX6Fp')
    expect(screen.getByRole('link', { name: 'Apple Music' })).toHaveAttribute('href', 'https://music.apple.com/us/artist/jackson-yandell/1737699772')
    expect(screen.getByRole('link', { name: 'Amazon Music' })).toHaveAttribute('href', 'https://music.amazon.com/artists/B0CYYSGXSW/jackson-yandell')
  })

  it('publishes the studio update separately without a release date', () => {
    const { container } = render(<StudioSection />)
    expect(screen.getByRole('heading', { name: 'King Nightmare' })).toBeInTheDocument()
    expect(screen.getByText('In production')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'King Nightmare project artwork' })).toHaveAttribute('src', '/artwork/king-nightmare.jpg')
    expect(container.querySelector('time')).not.toBeInTheDocument()
  })

  it('keeps distributor-verified songwriting credits across the catalog', () => {
    expect(RELEASES.every((release) => release.credits?.songwriters?.length)).toBe(true)
    const release = RELEASES.find(({ slug }) => slug === 'what-do-you-know-gnl')!
    render(<ReleasePage release={release} />)
    expect(screen.getByText('Chris Jackson and Jay Yandell')).toBeInTheDocument()
  })

  it('shows the documented credits and the campaign teaser on the released single page', () => {
    render(<ReleasePage release={FEATURED_RELEASE} />)
    expect(screen.getByRole('heading', { name: 'Credits' })).toBeInTheDocument()
    expect(screen.getByText('December 31, 2026').parentElement).toHaveTextContent(/^Out Now \/ December 31, 2026$/)
    for (const [name, href] of [
      ['Spotify', 'https://open.spotify.com/track/4sJu5KczE58VnE2LRI61mL'],
      ['Apple Music', 'https://music.apple.com/us/album/the-last-night-single/6846916913'],
      ['Amazon Music', 'https://music.amazon.com/albums/B0HVZ7DDKJ'],
      ['YouTube Music', 'https://music.youtube.com/browse/MPREb_QXz9LiCsi4L'],
      ['HyperFollow', 'https://distrokid.com/hyperfollow/jacksonyandell/the-last-night'],
    ]) {
      expect(screen.getByRole('link', { name })).toHaveAttribute('href', href)
    }
    expect(screen.getByText('Guitars')).toBeInTheDocument()
    expect(screen.getByText('Vocals')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /release teaser/i })).toHaveAttribute(
      'href', 'https://www.youtube.com/shorts/OKD1g7WGPc0',
    )
  })
})
