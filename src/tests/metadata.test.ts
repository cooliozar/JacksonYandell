import { describe, expect, it } from 'vitest'
import { render } from '../entry-server'
import { renderHead, renderSitemap } from '../data/metadata'
import { getPage, INDEXABLE_PATHS } from '../data/routes'

describe('Static page metadata', () => {
  it('returns the canonical, approved artwork, and recording schema for the featured single', () => {
    const head = renderHead(getPage('/releases/the-last-night'))
    expect(head).toContain('<link rel="canonical" href="https://www.jacksonyandell.com/releases/the-last-night" />')
    expect(head).toContain('property="og:image" content="https://www.jacksonyandell.com/artwork/the-last-night.jpg"')
    expect(head).toContain('"@type":"MusicRecording"')
    expect(head).toContain('"datePublished":"2026-12-31"')
    expect(head).toContain('"sameAs":["https://open.spotify.com/track/4sJu5KczE58VnE2LRI61mL"')
    expect(head).toContain('Listen to The Last Night')
    expect(head).not.toMatch(/pre-save|pre-order/i)
  })

  it('uses production URLs and includes only indexable pages in the sitemap', () => {
    expect(renderHead(getPage('/'))).toContain('"@type":"MusicGroup"')
    const sitemap = renderSitemap(INDEXABLE_PATHS)
    expect(sitemap.match(/<loc>/g)).toHaveLength(11)
    expect(sitemap).toContain('https://www.jacksonyandell.com/privacy')
    expect(sitemap).not.toContain('/404')
    expect(renderHead(getPage('/missing'))).toContain('content="noindex"')
  })

  it('uses Jay Yandell in artist and recording structured data', () => {
    expect(renderHead(getPage('/'))).toContain('"@type":"Person","name":"Jay Yandell"')
    expect(renderHead(getPage('/releases/what-do-you-know-gnl')))
      .toContain('"@type":"Person","name":"Jay Yandell"')
  })

  it.each(INDEXABLE_PATHS)('omits the former display name in public HTML for %s', (path) => {
    const { head, body } = render(path)
    expect(head + body).not.toMatch(/\bKevin\b/i)
  })
})
