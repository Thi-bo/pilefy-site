import { Search, Home, FolderOpen, Wrench, Settings, ScanLine, CheckCircle2, WifiOff, MoreVertical } from 'lucide-react'

const tabIcons = [Home, FolderOpen, Wrench, Settings]

/** Aperçu stylisé de l'écran Fichiers de l'app (pas une capture). */
export default function PhoneMockup({ t }) {
  const m = t.mock
  return (
    <div className="mockup" aria-hidden="true">
      <div className="mockup-glow" />
      <div className="phone">
        <div className="phone-notch" />
        <div className="screen">
          <div className="screen-status"><span>9:41</span><span className="dots" /></div>
          <div className="screen-title">{m.title}</div>
          <div className="screen-search"><Search size={14} />{m.search}</div>
          <ul className="screen-list">
            {m.docs.map((d, i) => (
              <li key={d.name} style={{ '--i': i }}>
                <span className="pdf-thumb">PDF</span>
                <span className="doc-text">
                  <strong>{d.name}</strong>
                  <small>{d.meta}</small>
                </span>
                <MoreVertical size={14} className="doc-more" />
              </li>
            ))}
          </ul>
          <span className="screen-fab"><ScanLine size={16} />{m.scan}</span>
          <nav className="screen-tabs">
            {m.tabs.map((label, i) => {
              const I = tabIcons[i]
              return (
                <span key={label} className={i === 1 ? 'is-active' : ''}>
                  <I size={15} />
                  {label}
                </span>
              )
            })}
          </nav>
        </div>
      </div>
      <div className="float-card float-toast">
        <CheckCircle2 size={18} />
        <span>{m.toast}</span>
      </div>
      <div className="float-card float-offline">
        <WifiOff size={16} />
        <span>{t.stats[3].value}</span>
      </div>
    </div>
  )
}
