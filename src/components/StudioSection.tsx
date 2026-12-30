import { STUDIO_UPDATE } from '../data/releases'

export default function StudioSection() {
  return (
    <section className="studio-section section" aria-labelledby="studio-title" id="studio">
      <div className="section-inner">
        <header className="section-header">
          <h2 className="section-title" id="studio-title">From the studio</h2>
          <div className="section-rule" aria-hidden="true" />
        </header>
        <article className="studio-card">
          <img
            src={STUDIO_UPDATE.artwork.src}
            alt="King Nightmare project artwork"
            width={STUDIO_UPDATE.artwork.width}
            height={STUDIO_UPDATE.artwork.height}
            loading="lazy"
            decoding="async"
          />
          <div>
            <p className="eyebrow">{STUDIO_UPDATE.status}</p>
            <h3>{STUDIO_UPDATE.title}</h3>
          </div>
        </article>
      </div>
    </section>
  )
}
