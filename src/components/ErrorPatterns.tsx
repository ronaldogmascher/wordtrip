import { Link } from 'react-router-dom'
import { ERROR_KINDS, errorPatterns, type ExamMistake } from '../study/errorKind.ts'

// "Seus pontos fracos": the test mistakes grouped by kind (3rd person, irregular past…), each with
// the share of all the mistakes and a link to the Gramática topic (or the Oficina) that trains it.

export default function ErrorPatterns({ mistakes, limit = 4 }: { mistakes: ExamMistake[]; limit?: number }) {
  const patterns = errorPatterns(mistakes).slice(0, limit)
  if (!patterns.length) return null
  return (
    <ul className="error-patterns">
      {patterns.map((p) => {
        const info = ERROR_KINDS[p.kind]
        return (
          <li key={p.kind}>
            <p><strong>{info.icon} {info.label}: {p.share}%</strong> <span className="muted">({p.count} {p.count === 1 ? 'erro' : 'erros'}: {p.words.slice(0, 5).join(', ')}{p.words.length > 5 ? '…' : ''})</span></p>
            <p className="muted">{info.advice}</p>
            {info.topic
              ? <Link className="button" to={`/gramatica?tema=${info.topic}&modo=treino`}>📝 Treinar na Gramática</Link>
              : <Link className="button" to="/oficina">🔧 Reforçar na Oficina</Link>}
          </li>
        )
      })}
    </ul>
  )
}
