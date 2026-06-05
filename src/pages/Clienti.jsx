const CLIENTI = [
  { nome: 'Acme S.r.l.', referente: 'Luca Bianchi', email: 'luca@acme.it' },
  { nome: 'Beta Group', referente: 'Sara Verdi', email: 'sara@betagroup.it' },
  { nome: 'Gamma Spa', referente: 'Marco Neri', email: 'marco@gammaspa.it' },
]

export default function Clienti() {
  return (
    <section>
      <h1>Clienti</h1>
      <p className="page-lead">Elenco dei tuoi clienti.</p>
      <table className="table">
        <thead>
          <tr>
            <th>Azienda</th>
            <th>Referente</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {CLIENTI.map((c) => (
            <tr key={c.email}>
              <td>{c.nome}</td>
              <td>{c.referente}</td>
              <td>{c.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
