import { ARTIST } from '../data/socialLinks'
import './AboutSection.css'

export default function AboutSection() {
  return (
    <section className="about-section section" aria-labelledby="about-title" id="about">
      <div className="section-inner about-section-inner">
        <div className="about-content">
          <header className="section-header">
            <h2 className="section-title" id="about-title">About</h2>
            <div className="section-rule" aria-hidden="true" />
          </header>
          <p className="about-lead">{ARTIST.description}</p>
          <p>
            Their first songs took shape when they lived two streets apart and recorded
            together on a single-track cassette recorder. Chris plays guitar and Jay sings.
            They write and produce together, including their single The Last Night.
          </p>
        </div>
        <figure className="artist-photo art-frame" id="photos">
          <img
            src="/artwork/jackson-yandell.webp"
            alt="Chris Jackson and Jay Yandell seated together on a lounge bench"
            width={1200}
            height={900}
            loading="lazy"
            decoding="async"
          />
        </figure>
      </div>
    </section>
  )
}
