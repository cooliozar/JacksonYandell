import { formatReleaseDate } from '../data/releases'
import type { Release } from '../data/releases'

export function ReleaseStatus({ release }: { release: Release }) {
  return (
    <p className="release-status">
      {release.publication.status === 'released' ? (
        <>Out Now<span aria-hidden="true"> / </span></>
      ) : 'Coming '}
      <time dateTime={release.releaseDate}>{formatReleaseDate(release.releaseDate)}</time>
    </p>
  )
}

export default function ReleaseActions({ release, featured = false }: { release: Release; featured?: boolean }) {
  const publication = release.publication
  if (publication.status === 'pre-release') {
    return (
      <a className="btn btn--primary" href={publication.preSaveUrl} target="_blank" rel="noopener noreferrer">
        Pre-save / pre-order <span aria-hidden="true">↗</span>
      </a>
    )
  }

  return (
    <>
      {(featured ? publication.links.slice(0, 1) : publication.links).map(({ name, url }, index) => (
        <a
          key={url}
          className={`btn btn--${index === 0 ? 'primary' : 'secondary'}`}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {name} <span aria-hidden="true">↗</span>
        </a>
      ))}
    </>
  )
}
