import { ARTIST } from '../data/socialLinks'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-rule" aria-hidden="true" />
        <p className="footer-copy">© {ARTIST.name}. All rights reserved.</p>
      </div>
    </footer>
  )
}
