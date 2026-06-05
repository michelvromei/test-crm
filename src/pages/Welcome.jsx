import { Link } from 'react-router-dom'
import { useAuth } from '../auth.jsx'
import { features } from '../data.js'

export default function Welcome() {
  const { user } = useAuth()
  const ctaTo = user ? '/app' : '/login'

  return (
    <div className="welcome">
      <header className="welcome-nav">
        <span className="welcome-brand">
          <span className="brand-mark">G</span> Galdieri Rent
        </span>
        <Link className="btn btn-ghost" to={ctaTo}>
          {user ? 'Vai alla dashboard' : 'Accedi'}
        </Link>
      </header>

      <main className="welcome-hero">
        <p className="welcome-eyebrow">Galdieri Rent · Gestionale clienti</p>
        <h1>Benvenuto nel tuo CRM</h1>
        <p className="welcome-subtitle">
          Tieni sotto controllo clienti, attività e risultati in un unico posto,
          semplice e veloce.
        </p>
        <div className="welcome-actions">
          <Link className="btn btn-primary" to={ctaTo}>
            {user ? 'Apri la dashboard' : 'Inizia ora'}
          </Link>
          <a className="btn btn-ghost" href="#features">
            Scopri di più
          </a>
        </div>
      </main>

      <section id="features" className="welcome-features">
        {features.map((f) => (
          <article className="feature-card" key={f.title}>
            <span className="feature-icon" aria-hidden="true">
              {f.icon}
            </span>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </article>
        ))}
      </section>

      <footer className="welcome-footer">© {2026} Galdieri Rent — Gestionale Clienti</footer>
    </div>
  )
}
