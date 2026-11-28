import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import Logo from './Logo.jsx'
import { href, pathFor } from '../site.js'

export default function Header({ t, page }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const home = href(t.home)
  const other = t.lang === 'fr' ? 'en' : 'fr'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
  }, [open])

  const links = [
    ['#fonctionnalites', t.nav.features],
    ['#comment', t.nav.how],
    ['#vie-privee', t.nav.privacy],
    ['#faq', t.nav.faq],
  ]

  return (
    <header className={'header' + (scrolled ? ' is-scrolled' : '')}>
      <div className="container header-inner">
        <a className="brand" href={home} aria-label="Pilefy">
          <Logo size={32} />
          <span>Pilefy</span>
        </a>
        <nav className={'nav' + (open ? ' is-open' : '')} aria-label={t.nav.menu}>
          {links.map(([anchor, label]) => (
            <a key={anchor} href={(page === 'home' ? '' : home) + anchor} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a className="nav-lang" href={href(pathFor(page, other))} hrefLang={other} lang={other}>
            {t.nav.switchLabel}
          </a>
          <a className="btn btn-primary nav-cta" href={(page === 'home' ? '' : home) + '#telecharger'} onClick={() => setOpen(false)}>
            {t.nav.download}
          </a>
        </nav>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-label={open ? t.nav.close : t.nav.menu}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  )
}
