import Header from './components/Header'
import Hero from './components/Hero'
import MusicSection from './components/MusicSection'
import AboutSection from './components/AboutSection'
import VideosSection from './components/VideosSection'
import StudioSection from './components/StudioSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import AtmosphericGrain from './components/AtmosphericGrain'
import ReleasePage from './components/ReleasePage'
import { getPage } from './data/routes'
import './styles/sections.css'
import './App.css'

export default function App({ pathname = '/' }: { pathname?: string }) {
  const page = getPage(pathname)
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <AtmosphericGrain />
      <Header home={page.kind === 'home'} />
      <main id="main" tabIndex={-1}>
        {page.kind === 'home' && (
          <>
            <Hero />
            <MusicSection />
            <VideosSection />
            <AboutSection />
            <StudioSection />
            <ContactSection />
          </>
        )}
        {page.kind === 'release' && <ReleasePage release={page.release} />}
        {page.kind === 'privacy' && (
          <article className="release-page">
            <div className="section-inner release-detail">
              <h1>Privacy</h1>
              <p>This site has no sign-up form, user account or visitor analytics script. The host may process connection details and request logs to deliver and secure the site.</p>
              <p>Streaming, video, pre-save and social links open third-party services. Review their privacy practices before sharing information or connecting an account.</p>
              <p>For contact channels, see <a href="/#contact">Contact</a>.</p>
            </div>
          </article>
        )}
        {page.kind === 'not-found' && (
          <div className="release-page">
            <div className="section-inner release-detail">
              <h1>Page not found</h1>
              <a href="/#music" className="back-link">Explore Jackson Yandell’s music</a>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  )
}
