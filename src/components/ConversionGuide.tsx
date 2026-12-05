import { GUIDES, type GuideId } from '../numbers/guides.ts'

// A conversion table folded under a Medidas answer (formula, table and the trick to do it in your head).

export default function ConversionGuide({ id, open = false }: { id: GuideId; open?: boolean }) {
  const g = GUIDES[id]
  return (
    <details className="more-word conversion-guide" open={open}>
      <summary>📋 {g.title}: tabela e truque</summary>
      {g.formula.map((f) => <p key={f} className="conversion-formula">{f}</p>)}
      <table className="conversion-table">
        <thead><tr>{g.head.filter(Boolean).map((h) => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>{g.rows.map((r) => <tr key={r[0]}>{r.filter((c) => c !== undefined).map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
      </table>
      {g.trick && <p className="muted">🧠 {g.trick}</p>}
    </details>
  )
}
