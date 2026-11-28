import { hydrateRoot, createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles.css'

const root = document.getElementById('root')
const page = root.dataset.page || 'home'
const lang = document.documentElement.lang === 'en' ? 'en' : 'fr'

if (root.hasChildNodes()) hydrateRoot(root, <App page={page} lang={lang} />)
else createRoot(root).render(<App page={page} lang={lang} />)
