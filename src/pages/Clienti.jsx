import { clienti, initials } from '../data.js'

export default function Clienti() {
  return (
    <section className="page">
      <header className="page-head">
        <div>
          <h1>Clienti</h1>
          <p className="page-lead">Elenco dei tuoi clienti.</p>
        </div>
        <span className="count-pill">{clienti.length} clienti</span>
      </header>

      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Azienda</th>
              <th>Referente</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {clienti.map((c) => (
              <tr key={c.email}>
                <td>
                  <span className="cell-company">
                    <span className="avatar avatar-sm" aria-hidden="true">
                      {initials(c.nome)}
                    </span>
                    {c.nome}
                  </span>
                </td>
                <td>{c.referente}</td>
                <td>
                  <a className="cell-email" href={`mailto:${c.email}`}>
                    {c.email}
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
