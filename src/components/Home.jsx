import { ArrowRight, ShieldCheck, Check, Plus } from 'lucide-react'
import Icon from './Icon.jsx'
import PhoneMockup, { Phone } from './PhoneMockup.jsx'
import StoreButtons from './StoreButtons.jsx'
import { href } from '../site.js'

export default function Home({ t }) {
  return (
    <main id="contenu">
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="badge"><ShieldCheck size={15} aria-hidden="true" />{t.hero.badge}</span>
            <h1>
              {t.hero.title} <span className="accent">{t.hero.accent}</span>
            </h1>
            <p className="lead">{t.hero.subtitle}</p>
            <div id="telecharger" className="hero-actions">
              <StoreButtons t={t} />
              <a className="link-arrow" href="#fonctionnalites">
                {t.hero.secondary} <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
            <p className="hero-note">{t.hero.note}</p>
          </div>
          <PhoneMockup t={t} />
        </div>
      </section>

      <section className="stats" aria-label="Pilefy">
        <div className="container"><div className="stats-grid">
          {t.stats.map((s) => (
            <div key={s.label} className="stat">
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div></div>
      </section>

      <section className="section gallery-section">
        <div className="container">
          <header className="section-head is-center">
            <p className="eyebrow">{t.gallery.eyebrow}</p>
            <h2>{t.gallery.title}</h2>
            <p className="section-sub">{t.gallery.subtitle}</p>
          </header>
          <div className="gallery">
            <figure className="reveal">
              <Phone lang={t.lang} screen="accueil" theme="light" alt={t.mock.altHome} />
              <figcaption>{t.gallery.home}</figcaption>
            </figure>
            <figure className="reveal">
              <Phone lang={t.lang} screen="fichiers" theme="dark" alt={t.mock.altFiles} />
              <figcaption>{t.gallery.files}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id="fonctionnalites" className="section">
        <div className="container">
          <header className="section-head">
            <p className="eyebrow">{t.features.eyebrow}</p>
            <h2>{t.features.title}</h2>
            <p className="section-sub">{t.features.subtitle}</p>
          </header>
          <ul className="feature-grid">
            {t.features.items.map((f) => (
              <li key={f.title} className="feature reveal">
                <span className="feature-icon"><Icon name={f.icon} /></span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="comment" className="section section-tint">
        <div className="container">
          <header className="section-head">
            <p className="eyebrow">{t.steps.eyebrow}</p>
            <h2>{t.steps.title}</h2>
          </header>
          <ol className="steps">
            {t.steps.items.map((s, i) => (
              <li key={s.title} className="step reveal">
                <span className="step-num">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="vie-privee" className="section">
        <div className="container privacy-grid">
          <div className="privacy-copy reveal">
            <p className="eyebrow">{t.privacy.eyebrow}</p>
            <h2>{t.privacy.title}</h2>
            <p className="section-sub">{t.privacy.text}</p>
            <a className="link-arrow" href={href(t.privacyPath)}>
              {t.privacy.link} <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
          <ul className="privacy-points reveal">
            {t.privacy.points.map((p) => (
              <li key={p}><span className="check"><Check size={16} aria-hidden="true" /></span>{p}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="faq" className="section section-tint">
        <div className="container narrow">
          <header className="section-head">
            <p className="eyebrow">{t.faq.eyebrow}</p>
            <h2>{t.faq.title}</h2>
          </header>
          <div className="faq">
            {t.faq.items.map((item) => (
              <details key={item.q}>
                <summary>
                  <span>{item.q}</span>
                  <Plus size={18} className="faq-icon" aria-hidden="true" />
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta reveal">
            <h2>{t.cta.title}</h2>
            <p>{t.cta.text}</p>
            <StoreButtons t={t} center />
          </div>
        </div>
      </section>
    </main>
  )
}
