// Génère une page HTML statique par route (SEO : contenu lisible sans JavaScript).
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const { render, pages, absolute } = await import(
  pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href
)

for (const page of pages) {
  const { html, head } = render(page)
  const out = template
    .replace('%LANG%', page.lang)
    .replace('<!--app-head-->', head)
    .replace('<div id="root"><!--app-html--></div>', `<div id="root" data-page="${page.id}">${html}</div>`)
  const dir = path.join(dist, page.path)
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'index.html'), out)
  console.log('  ✓', '/' + page.path)
}

// 404 : la page d'accueil française, non indexée.
const notFound = fs
  .readFileSync(path.join(dist, 'index.html'), 'utf8')
  .replace('<meta name="robots" content="index, follow, max-image-preview:large" />', '<meta name="robots" content="noindex" />')
fs.writeFileSync(path.join(dist, '404.html'), notFound)

const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages
  .map((p) => {
    const twins = pages.filter((o) => o.id === p.id)
    return `  <url>
    <loc>${absolute(p.path)}</loc>
    <lastmod>${today}</lastmod>
    <priority>${p.id === 'home' ? '1.0' : '0.5'}</priority>
${twins.map((o) => `    <xhtml:link rel="alternate" hreflang="${o.lang}" href="${absolute(o.path)}" />`).join('\n')}
  </url>`
  })
  .join('\n')}
</urlset>
`
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap)
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${absolute('sitemap.xml')}\n`)
fs.writeFileSync(path.join(dist, '.nojekyll'), '')
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true })
console.log('  ✓ sitemap.xml, robots.txt, 404.html')
