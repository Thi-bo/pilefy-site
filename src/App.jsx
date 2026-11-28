import { useEffect } from 'react'
import Header from './components/Header.jsx'
import Home from './components/Home.jsx'
import PrivacyPage from './components/PrivacyPage.jsx'
import Footer from './components/Footer.jsx'
import { contents } from './site.js'

export default function App({ page, lang }) {
  const t = contents[lang]

  // Apparition douce des blocs au défilement (le contenu reste visible sans JS).
  useEffect(() => {
    const items = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    document.documentElement.classList.add('js-reveal')
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible')
          io.unobserve(e.target)
        }
      })
    }, { rootMargin: '0px 0px -8% 0px' })
    items.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <a className="skip-link" href="#contenu">{lang === 'fr' ? 'Aller au contenu' : 'Skip to content'}</a>
      <Header t={t} page={page} />
      {page === 'home' ? <Home t={t} /> : <PrivacyPage t={t} />}
      <Footer t={t} page={page} />
    </>
  )
}
