const ATTIVITA = [
  { titolo: 'Chiamata di follow-up Acme', scadenza: '2026-06-08', stato: 'Da fare' },
  { titolo: 'Inviare preventivo Beta Group', scadenza: '2026-06-10', stato: 'In corso' },
  { titolo: 'Riunione Gamma Spa', scadenza: '2026-06-12', stato: 'Da fare' },
]

export default function Attivita() {
  return (
    <section>
      <h1>Attività</h1>
      <p className="page-lead">Task e scadenze in programma.</p>
      <ul className="task-list">
        {ATTIVITA.map((a) => (
          <li key={a.titolo} className="task-item">
            <div>
              <strong>{a.titolo}</strong>
              <span className="task-due">Scadenza: {a.scadenza}</span>
            </div>
            <span className="badge">{a.stato}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
