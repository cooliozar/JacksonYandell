import SocialLinks from './SocialLinks'
import { SOCIAL_LINKS } from '../data/socialLinks'
import { DISCOGRAPHY, formatReleaseDate, releasePath } from '../data/releases'
import './MusicSection.css'

const STREAMING_PROFILES = SOCIAL_LINKS.filter(({ category }) => category === 'stream')

export default function MusicSection() {
  return (
    <section className="music-section section" aria-labelledby="music-title" id="music">
      <div className="section-inner">
        <header className="section-header">
          <h2 className="section-title" id="music-title">Discography</h2>
          <div className="section-rule" aria-hidden="true" />
        </header>

        <ul className="album-grid" role="list">
          {DISCOGRAPHY.map((release) => (
            <li key={release.slug}>
              <a className="album-card" href={releasePath(release)}>
                <img
                  src={release.artwork.src}
                  alt=""
                  width={release.artwork.size}
                  height={release.artwork.size}
                  loading="lazy"
                  decoding="async"
                />
                <div className="album-info">
                  <div>
                    <h3>{release.title}</h3>
                    <time dateTime={release.releaseDate}>{formatReleaseDate(release.releaseDate)}</time>
                  </div>
                  <span className="album-arrow" aria-hidden="true">↗</span>
                </div>
              </a>
            </li>
          ))}
        </ul>

        <div className="music-platforms">
          <h3>Stream Jackson Yandell</h3>
          <SocialLinks links={STREAMING_PROFILES} />
        </div>
      </div>
    </section>
  )
}
