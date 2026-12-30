import SocialLinks from './SocialLinks'
import { SOCIAL_LINKS } from '../data/socialLinks'
import './ContactSection.css'

const FOLLOW_LINKS = SOCIAL_LINKS.filter(({ category }) => category === 'social')

export default function ContactSection() {
  return (
    <section className="contact-section section" aria-label="Contact" id="contact">
      <div className="section-inner">
        <header className="section-header">
          <h2 className="section-title">Contact</h2>
          <div className="section-rule" aria-hidden="true" />
        </header>

        <div className="contact-grid">
          <div className="contact-emails">
            <h3 className="contact-subtitle">Get in Touch</h3>
            <p>For booking and press inquiries, find Jackson Yandell on their official social channels.</p>
            <a className="contact-channel-link" href="https://linktr.ee/jacksonyandell">Jackson Yandell on Linktree</a>
          </div>

          <div className="contact-social">
            <h3 className="contact-subtitle">Follow Along</h3>
            <SocialLinks links={FOLLOW_LINKS} className="contact-social-links" />
          </div>
        </div>
      </div>
    </section>
  )
}
