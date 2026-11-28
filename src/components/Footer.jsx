import Logo from './Logo.jsx'
import { href, pathFor, site } from '../site.js'

export default function Footer({ t, page }) {
  const year = 2026
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a className="brand" href={href(t.home)}>
            <Logo size={28} />
            <span>Pilefy</span>
          </a>
          <p>{t.footer.tagline}</p>
        </div>
        <nav className="footer-links" aria-label={t.footer.language}>
          <a href={href(t.privacyPath)}>{t.footer.privacy}</a>
          <a href={href(pathFor(page, 'fr'))} hrefLang="fr" lang="fr" aria-current={t.lang === 'fr' ? 'page' : undefined}>Français</a>
          <a href={href(pathFor(page, 'en'))} hrefLang="en" lang="en" aria-current={t.lang === 'en' ? 'page' : undefined}>English</a>
        </nav>
      </div>
      <div className="container footer-bottom">
        <span>© {year} Pilefy. {t.footer.rights}</span>
        <span>v{site.version}</span>
      </div>
    </footer>
  )
}
