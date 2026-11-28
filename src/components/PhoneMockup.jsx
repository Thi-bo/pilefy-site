import { CheckCircle2, WifiOff } from 'lucide-react'
import { href } from '../site.js'

/** Vraie capture de l'app dans un cadre de téléphone. */
export function Phone({ lang, screen, theme, alt, eager = false }) {
  const src = (t) => href(`screens/${lang}-${t}-${screen}.webp`)
  const img = (
    <img
      src={src(theme || 'light')}
      alt={alt}
      width="780"
      height="1688"
      loading={eager ? 'eager' : 'lazy'}
      fetchpriority={eager ? 'high' : undefined}
      decoding="async"
    />
  )
  return (
    <div className="phone">
      <div className="screen">
        {theme ? img : (
          <picture>
            <source srcSet={src('dark')} media="(prefers-color-scheme: dark)" />
            {img}
          </picture>
        )}
      </div>
    </div>
  )
}

export default function PhoneMockup({ t }) {
  return (
    <div className="mockup">
      <div className="mockup-glow" aria-hidden="true" />
      <Phone lang={t.lang} screen="fichiers" alt={t.mock.altFiles} eager />
      <div className="float-card float-toast" aria-hidden="true">
        <CheckCircle2 size={18} />
        <span>{t.mock.toast}</span>
      </div>
      <div className="float-card float-offline" aria-hidden="true">
        <WifiOff size={16} />
        <span>{t.stats[3].value}</span>
      </div>
    </div>
  )
}
