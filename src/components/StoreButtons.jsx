import { Download } from 'lucide-react'
import { site } from '../site.js'

function PlayGlyph() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#34A853" d="M3.6 2.3 13.4 12l-9.8 9.7c-.4-.2-.6-.7-.6-1.2V3.5c0-.5.2-1 .6-1.2Z" />
      <path fill="#FBBC04" d="m16.6 15.2-3.2-3.2 3.2-3.2 3.7 2.1c1 .6 1 1.6 0 2.2l-3.7 2.1Z" />
      <path fill="#EA4335" d="M16.6 15.2 13.4 12l-9.8 9.7c.4.2.9.2 1.4-.1l11.6-6.4Z" />
      <path fill="#4285F4" d="M16.6 8.8 5 2.4c-.5-.3-1-.3-1.4-.1L13.4 12l3.2-3.2Z" />
    </svg>
  )
}

export default function StoreButtons({ t, center = false }) {
  const live = Boolean(site.playStoreUrl)
  return (
    <>
    <div className={'store-buttons' + (center ? ' is-center' : '')}>
      {live ? (
        <a className="btn btn-store" href={site.playStoreUrl} rel="noopener">
          <PlayGlyph />
          <span>{t.hero.play}</span>
        </a>
      ) : (
        <span className="btn btn-store is-soon" aria-disabled="true">
          <PlayGlyph />
          <span>{t.hero.playSoon}</span>
        </span>
      )}
      {site.apkUrl && (
        <a className="btn btn-ghost btn-apk" href={site.apkUrl} rel="noopener" download>
          <Download size={18} aria-hidden="true" />
          <span>{t.hero.apk}</span>
        </a>
      )}
    </div>
    {site.apkUrl && (
      <p className={'apk-note' + (center ? ' is-center' : '')}>
        {t.hero.apkNote.replace(' ({size})', site.apkSize ? ` (${site.apkSize} ${t.lang === "fr" ? "Mo" : "MB"})` : '')}
      </p>
    )}
    </>
  )
}
