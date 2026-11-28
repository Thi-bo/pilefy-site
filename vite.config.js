import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { site } from './site.config.js'

// Le site peut vivre dans un sous-dossier (GitHub Pages) : on en déduit `base`.
const base = new URL(site.url + '/').pathname

export default defineConfig({
  base,
  plugins: [react()],
  define: { __SITE__: JSON.stringify({ ...site, base }) },
})
