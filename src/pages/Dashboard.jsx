import { Link } from 'react-router-dom'
import { stats, attivita, statoVariant, formatDate } from '../data.js'
import { IconArrowUp } from '../icons.jsx'

export default function Dashboard() {
  const prossime = attivita.slice(0, 3)

  return (
    <section className="page">
      <header className="page-head">
        <div>
          <h1>Dashboard</h1>
          <p className="page-lead">Panoramica della tua attività.</p>
        </div>
      </header>

      <div className="stats">
        {stats.map(({ label, value, trend, icon: Icon }) => (
          <div className="stat-card" key={label}>
            <span className="stat-icon" aria-hidden="true">
              <Icon />
            </span>
            <span className="stat-value">{value}</span>
            <span className="stat-label">{label}</span>
            <span className="stat-trend">
              <IconArrowUp width={14} height={14} />
              {trend}
            </span>
          </div>
        ))}
      </div>

      <div className="panel">
        <div className="panel-head">
          <h3>Prossime attività</h3>
          <Link className="panel-link" to="/app/attivita">
            Vedi tutte →
          </Link>
        </div>
        <ul className="task-list">
          {prossime.map((t) => (
            <li className="task-item" key={t.titolo}>
              <div>
                <strong>{t.titolo}</strong>
                <span className="task-due">Scadenza: {formatDate(t.scadenza)}</span>
              </div>
              <span className={`badge ${statoVariant(t.stato)}`}>{t.stato}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
