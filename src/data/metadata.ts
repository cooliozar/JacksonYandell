import { FEATURED_RELEASE, formatReleaseDate, releasePath } from './releases'
import type { Release } from './releases'
import { ARTIST, SOCIAL_LINKS } from './socialLinks'
import type { SitePage } from './routes'

const groupId = `${ARTIST.site}/#artist`

function artistSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'MusicGroup',
    '@id': groupId,
    name: ARTIST.name,
    url: `${ARTIST.site}/`,
    description: ARTIST.description,
    member: ARTIST.members.map((name) => ({ '@type': 'Person', name })),
    sameAs: SOCIAL_LINKS.map(({ url }) => url),
  }
}

function releaseSchema(release: Release) {
  const url = `${ARTIST.site}${releasePath(release)}`
  return {
    '@context': 'https://schema.org',
    '@type': 'MusicRecording',
    '@id': `${url}#recording`,
    name: release.title,
    datePublished: release.publication.status === 'released' ? release.releaseDate : undefined,
    url,
    image: `${ARTIST.site}${release.artwork.src}`,
    byArtist: { '@type': 'MusicGroup', '@id': groupId, name: ARTIST.name, url: `${ARTIST.site}/` },
    sameAs: release.publication.status === 'released'
      ? release.publication.links.map(({ url }) => url)
      : undefined,
    composer: release.credits?.songwriters?.map((name) => ({ '@type': 'Person', name })),
  }
}

const escapeHtml = (value: string) =>
  value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')

export function renderHead(page: SitePage) {
  if (page.kind === 'not-found') {
    return `<title>Page not found | ${ARTIST.name}</title>\n<meta name="robots" content="noindex" />`
  }

  if (page.kind === 'privacy') {
    const title = 'Privacy | Jackson Yandell'
    const url = ARTIST.site + '/privacy'
    const description = 'How the Jackson Yandell website handles visitor information.'
    return [
      `<title>${title}</title>`,
      `<meta name="description" content="${description}" />`,
      `<link rel="canonical" href="${url}" />`,
      `<meta property="og:title" content="${title}" />`,
      `<meta property="og:description" content="${description}" />`,
      `<meta property="og:url" content="${url}" />`,
      `<meta property="og:image" content="${ARTIST.site}${FEATURED_RELEASE.artwork.src}" />`,
    ].join('\n')
  }

  const isHome = page.kind === 'home'
  const release = isHome ? FEATURED_RELEASE : page.release
  const date = formatReleaseDate(release.releaseDate)
  const releaseDescription = release.publication.status === 'pre-release'
    ? `${release.title}, the new single by ${ARTIST.name}, arrives ${date}. Pre-save or pre-order now.`
    : `Listen to ${release.title}, the ${date} single by ${ARTIST.name}.`
  const title = isHome ? `${ARTIST.name} | Official Website` : `${release.title} | ${ARTIST.name}`
  const description = isHome ? `${releaseDescription} Explore the official discography and videos.` : releaseDescription
  const canonical = `${ARTIST.site}${isHome ? '/' : releasePath(release)}`
  const image = `${ARTIST.site}${release.artwork.src}`
  const imageAlt = `${release.title} cover artwork`
  const schema = isHome ? artistSchema() : releaseSchema(release)

  return [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:site_name" content="${ARTIST.name}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="${release.artwork.size}" />`,
    `<meta property="og:image:height" content="${release.artwork.size}" />`,
    `<meta property="og:image:alt" content="${escapeHtml(imageAlt)}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<meta name="twitter:image:alt" content="${escapeHtml(imageAlt)}" />`,
    `<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>`,
  ].join('\n    ')
}

export function renderSitemap(paths: readonly string[]) {
  const urls = paths.map((path) => `  <url><loc>${escapeHtml(ARTIST.site + path)}</loc></url>`)
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n')
}

export const ROBOTS = `User-agent: *\nAllow: /\nSitemap: ${ARTIST.site}/sitemap.xml\n`
