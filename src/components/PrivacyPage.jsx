import { ArrowLeft } from 'lucide-react'
import { href, site } from '../site.js'

export default function PrivacyPage({ t }) {
  const p = t.privacyPage
  return (
    <main id="contenu" className="legal">
      <div className="container narrow">
        <a className="link-arrow back" href={href(t.home)}>
          <ArrowLeft size={16} aria-hidden="true" /> {p.back}
        </a>
        <h1>{p.title}</h1>
        <p className="legal-updated">{p.updated}</p>
        <p className="lead">{p.intro}</p>
        {p.sections.map((s) => (
          <section key={s.h}>
            <h2>{s.h}</h2>
            {s.p?.map((text) => <p key={text}>{text}</p>)}
            {s.list && (
              <ul>{s.list.map((li) => <li key={li}>{li}</li>)}</ul>
            )}
            {s.contact && (
              <p>
                {site.contactEmail
                  ? <a href={'mailto:' + site.contactEmail}>{site.contactEmail}</a>
                  : <em>{p.contactMissing}</em>}
              </p>
            )}
          </section>
        ))}
      </div>
    </main>
  )
}
