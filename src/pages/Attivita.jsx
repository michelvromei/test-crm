import { attivita, statoVariant, formatDate } from '../data.js'

export default function Attivita() {
  return (
    <section className="page">
      <header className="page-head">
        <div>
          <h1>Attività</h1>
          <p className="page-lead">Task e scadenze in programma.</p>
        </div>
        <span className="count-pill">{attivita.length} attività</span>
      </header>

      <ul className="task-list">
        {attivita.map((t) => (
          <li className="task-item" key={t.titolo}>
            <div className="task-main">
              <span className={`task-dot ${statoVariant(t.stato)}`} aria-hidden="true" />
              <div>
                <strong>{t.titolo}</strong>
                <span className="task-due">Scadenza: {formatDate(t.scadenza)}</span>
              </div>
            </div>
            <span className={`badge ${statoVariant(t.stato)}`}>{t.stato}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
