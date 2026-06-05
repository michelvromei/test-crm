import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

const FEATURES = [
  {
    icon: '👥',
    title: 'Gestione clienti',
    text: 'Anagrafiche complete, storico e contatti sempre a portata di mano.',
  },
  {
    icon: '✅',
    title: 'Attività e promemoria',
    text: 'Organizza task, scadenze e follow-up senza perdere un colpo.',
  },
  {
    icon: '📊',
    title: 'Dashboard chiara',
    text: 'Una visione immediata sull’andamento del tuo lavoro.',
  },
]

export default function Welcome() {
  const { user } = useAuth()

  return (
    <div className="welcome">
      <header className="welcome-nav">
        <span className="welcome-brand">CRM</span>
        <Link className="btn btn-ghost" to={user ? '/app' : '/login'}>
          {user ? 'Vai alla dashboard' : 'Accedi'}
        </Link>
      </header>

      <main className="welcome-hero">
        <p className="welcome-eyebrow">Gestionale clienti</p>
        <h1>Benvenuto nel tuo CRM</h1>
        <p className="welcome-subtitle">
          Tieni sotto controllo clienti, attività e risultati in un unico posto,
          semplice e veloce.
        </p>
        <div className="welcome-actions">
          <Link className="btn btn-primary" to={user ? '/app' : '/login'}>
            {user ? 'Apri la dashboard' : 'Inizia ora'}
          </Link>
          <a className="btn btn-ghost" href="#features">
            Scopri di più
          </a>
        </div>
      </main>

      <section id="features" className="welcome-features">
        {FEATURES.map((f) => (
          <article key={f.title} className="feature-card">
            <span className="feature-icon" aria-hidden="true">
              {f.icon}
            </span>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </article>
        ))}
      </section>

      <footer className="welcome-footer">
        © {2026} CRM — Gestionale Clienti
      </footer>
    </div>
  )
}
