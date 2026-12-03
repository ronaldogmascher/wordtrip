import { Link } from 'react-router-dom'
import { GRAMMAR_TOPIC_OPENS, ipaStageMilestone, featuresOpenedBy, type Milestone } from '../game/features.ts'
import { TOPICS } from '../grammar/exercises.ts'
import { RULE_TOPICS } from '../grammar/rules.ts'
import { STAGES } from '../ipa/camping.ts'
import { STAGES as DICTATION_STAGES } from '../dictation/trail.ts'

// "🆕 Peças novas no painel": what a milestone (the CNH or a boss) just installed in the motorhome.

export default function NewParts({ milestone }: { milestone: Milestone }) {
  const features = featuresOpenedBy(milestone)
  const stage = STAGES.findIndex((_, i) => i > 0 && ipaStageMilestone(i) === milestone)
  const topics = [...TOPICS, ...RULE_TOPICS].filter((t) => GRAMMAR_TOPIC_OPENS[t.id] === milestone)
  const dictation = DICTATION_STAGES.findIndex((s) => s.opens === milestone)
  if (!features.length && stage < 0 && !topics.length && dictation < 1) return null
  return (
    <div className="card new-parts">
      <h3>🆕 Peças novas no painel</h3>
      <ul>
        {features.map((f) => <li key={f.id}><Link to={f.to}>{f.icon} {f.name}</Link>: {f.about}</li>)}
        {stage >= 0 && <li><Link to="/ipa">🏕️ Trilha de IPA</Link>: o Desafio {stage + 1} ({STAGES[stage].name}) já pode abrir, depois do chefão do desafio anterior.</li>}
        {dictation > 0 && <li><Link to="/ditado">🎧 Ditado</Link>: o Desafio {dictation + 1} ({DICTATION_STAGES[dictation].name}) já pode abrir, depois do mini chefão do desafio anterior.</li>}
        {topics.length > 0 && <li><Link to="/gramatica">📝 Gramática</Link>: {topics.map((t) => t.label).join(', ')}.</li>}
      </ul>
      <p className="muted"><Link to="/garagem">🎛️ Ver a Garagem</Link></p>
    </div>
  )
}
