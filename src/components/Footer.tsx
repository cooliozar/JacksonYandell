import { ARTIST } from '../data/socialLinks'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-rule" aria-hidden="true" />
        <p className="footer-copy">© {ARTIST.name}. All rights reserved.</p>
        <nav aria-label="Footer" className="footer-links">
          <a href={ARTIST.studioSite}>JAMusicArt Studios</a>
          <a href="/privacy">Privacy</a>
        </nav>
      </div>
    </footer>
  )
}
