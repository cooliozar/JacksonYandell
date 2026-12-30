import logo from '../assets/images/JacksonYandellLogo.webp'
import { FEATURED_RELEASE, releasePath } from '../data/releases'
import type { Release } from '../data/releases'
import TimeLogoRing from './TimeLogoRing'
import ReleaseActions, { ReleaseStatus } from './ReleaseActions'
import './Hero.css'

export default function Hero({ release = FEATURED_RELEASE }: { release?: Release }) {
  return (
    <section className="hero-section" aria-label="Featured release" id="hero">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-bg-gradient" />
        <div className="hero-bg-vignette" />
      </div>
      <div className="hero-atmosphere" aria-hidden="true">
        <div className="hero-fog-1" />
        <div className="hero-fog-2" />
        <div className="hero-light-bloom" />
      </div>

      <div className="hero-content section-inner">
        <div className="hero-copy">
          <div className="hero-logo-wrap">
            <div className="hero-logo-glow" aria-hidden="true" />
            <img src={logo} alt="Jackson Yandell Logo" className="hero-logo" width={124} height={124} />
            <TimeLogoRing />
          </div>
          <p className="eyebrow">New single</p>
          <h1>{release.title}</h1>
          <ReleaseStatus release={release} />
          <div className="release-actions">
            <ReleaseActions release={release} featured />
            <a href={releasePath(release)} className="btn btn--secondary">Release details</a>
          </div>
        </div>
        <a className="hero-cover art-frame" href={releasePath(release)} aria-label={`Details for ${release.title}`}>
          <img
            src={release.artwork.src}
            alt={`${release.title} cover artwork`}
            width={release.artwork.size}
            height={release.artwork.size}
            fetchPriority="high"
          />
        </a>
      </div>
    </section>
  )
}
