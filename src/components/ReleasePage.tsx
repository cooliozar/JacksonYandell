import type { Release } from '../data/releases'
import { ARTIST } from '../data/socialLinks'
import ReleaseActions, { ReleaseStatus } from './ReleaseActions'
import { VideoCard } from './VideosSection'
import './ReleasePage.css'

export default function ReleasePage({ release }: { release: Release }) {
  const { credits } = release
  return (
    <article className="release-page">
      <div className="section-inner">
        <a className="back-link" href="/#music">← All music</a>
        <div className="release-layout">
          <div className="release-detail">
            <p className="eyebrow">{ARTIST.name} / Single</p>
            <h1>{release.title}</h1>
            <ReleaseStatus release={release} />
            {release.description && <p className="release-description">{release.description}</p>}
            <div className="release-actions">
              <ReleaseActions release={release} />
            </div>
          </div>
          <div className="art-frame release-cover">
            <img
              src={release.artwork.src}
              alt={`${release.title} cover artwork`}
              width={release.artwork.size}
              height={release.artwork.size}
              fetchPriority="high"
            />
          </div>
        </div>

        {credits && (
          <section className="release-credits" aria-labelledby="credits-title">
            <h2 className="section-title" id="credits-title">Credits</h2>
            <dl>
              {credits.songwriters && <div><dt>Songwriters</dt><dd>{credits.songwriters.join(' and ')}</dd></div>}
              {credits.producers && <div><dt>Producers</dt><dd>{credits.producers.join(' and ')}</dd></div>}
              {credits.performers?.map(({ name, role }) => (
                <div key={`${name}/${role}`}><dt>{role}</dt><dd>{name}</dd></div>
              ))}
              {credits.additional?.map(({ role, names }) => (
                <div key={role}><dt>{role}</dt><dd>{names.join(' and ')}</dd></div>
              ))}
            </dl>
          </section>
        )}

        {!!release.videos?.length && (
          <section className="release-videos" aria-label={`${release.title} videos`}>
            <h2 className="section-title">Video</h2>
            <div className="videos-grid">
              {release.videos.map((video) => <VideoCard key={video.url} video={video} />)}
            </div>
          </section>
        )}

      </div>
    </article>
  )
}
