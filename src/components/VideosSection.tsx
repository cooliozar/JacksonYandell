import { OFFICIAL_VIDEOS } from '../data/releases'
import type { OfficialVideo } from '../data/releases'
import { SOCIAL_LINKS } from '../data/socialLinks'
import './VideosSection.css'

export function VideoCard({ video }: { video: OfficialVideo }) {
  return (
    <article className="video-card">
      <a
        href={video.url}
        target="_blank"
        rel="noopener noreferrer"
        className="video-card-link"
      >
        {video.thumbnail && (
          <div className="video-thumbnail" aria-hidden="true">
            <img
              src={video.thumbnail.src}
              alt={video.thumbnail.alt}
              loading="lazy"
              decoding="async"
              className={`video-thumbnail-img${video.thumbnail.position === 'top' ? ' video-thumbnail-img--top' : ''}`}
            />
            <div className="video-play-btn" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            </div>
          </div>
        )}
        <div className="video-info">
          <h3 className="video-title">{video.title}</h3>
          <span className="video-link-label">Watch on YouTube ↗</span>
        </div>
      </a>
    </article>
  )
}

export default function VideosSection() {
  const channel = SOCIAL_LINKS.find(({ name }) => name === 'YouTube')
  return (
    <section className="videos-section section" aria-labelledby="videos-title" id="videos">
      <div className="section-inner">
        <header className="section-header">
          <h2 className="section-title" id="videos-title">Videos</h2>
          <div className="section-rule" aria-hidden="true" />
        </header>
        <div className="videos-grid">
          {OFFICIAL_VIDEOS.map((video) => <VideoCard key={video.url} video={video} />)}
        </div>
        {channel && <a className="video-channel" href={channel.url}>Jackson Yandell on YouTube ↗</a>}
      </div>
    </section>
  )
}
