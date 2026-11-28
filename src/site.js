/* global __SITE__ */
import fr from './content/fr.js'
import en from './content/en.js'

export const site = __SITE__
export const contents = { fr, en }

/** Lien interne qui respecte le sous-dossier de déploiement. */
export const href = (path = '') => site.base + path

/** URL absolue (canonical, Open Graph, sitemap). */
export const absolute = (path = '') => site.url + '/' + path

/** Toutes les pages pré-générées. */
export const pages = [
  { id: 'home', lang: 'fr', path: fr.home },
  { id: 'home', lang: 'en', path: en.home },
  { id: 'privacy', lang: 'fr', path: fr.privacyPath },
  { id: 'privacy', lang: 'en', path: en.privacyPath },
]

export const pathFor = (id, lang) =>
  id === 'home' ? contents[lang].home : contents[lang].privacyPath
