import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { absolute, contents, pages, pathFor, site } from './site.js'

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function jsonLd(data) {
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\u003c')}</script>`
}

function head({ id, lang, path }) {
  const t = contents[lang]
  const title = id === 'home' ? t.meta.title : t.meta.privacyTitle
  const description = id === 'home' ? t.meta.description : t.meta.privacyDescription
  const url = absolute(path)
  const image = absolute('og-image.png')
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    `<link rel="canonical" href="${url}" />`,
    `<link rel="alternate" hreflang="fr" href="${absolute(pathFor(id, 'fr'))}" />`,
    `<link rel="alternate" hreflang="en" href="${absolute(pathFor(id, 'en'))}" />`,
    `<link rel="alternate" hreflang="x-default" href="${absolute(pathFor(id, 'fr'))}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Pilefy" />`,
    `<meta property="og:locale" content="${t.locale}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Pilefy" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
  ]

  if (id === 'home') {
    const app = {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Pilefy',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Android 7.0+',
      softwareVersion: site.version,
      inLanguage: ['fr', 'en'],
      description,
      url,
      image: absolute('icon-512.png'),
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
      featureList: t.features.items.map((f) => f.title).join(', '),
    }
    if (site.playStoreUrl) app.downloadUrl = site.playStoreUrl
    tags.push(jsonLd(app))
    tags.push(jsonLd({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: t.faq.items.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    }))
    tags.push(jsonLd({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Pilefy',
      url: absolute(t.home),
      inLanguage: lang,
    }))
  }
  return tags.join('\n    ')
}

export function render(page) {
  return {
    html: renderToString(<App page={page.id} lang={page.lang} />),
    head: head(page),
  }
}

export { pages, absolute }
