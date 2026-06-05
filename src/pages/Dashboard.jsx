const STATS = [
  { label: 'Clienti', value: 24 },
  { label: 'Attività aperte', value: 7 },
  { label: 'Completate (mese)', value: 41 },
]

export default function Dashboard() {
  return (
    <section>
      <h1>Dashboard</h1>
      <p className="page-lead">Panoramica della tua attività.</p>
      <div className="stats">
        {STATS.map((s) => (
          <div key={s.label} className="stat-card">
            <span className="stat-value">{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
