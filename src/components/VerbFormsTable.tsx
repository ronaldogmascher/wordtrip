import type { VerbForms } from '../content/types.ts'
import type { Accent } from '../db/db.ts'
import { canSpeak, speak } from '../study/speech.ts'

/** The verb's forms; each one can be heard (🔊) when the browser has a voice. */
export default function VerbFormsTable({ lemma, forms, accent }: { lemma: string; forms: VerbForms; accent: Accent }) {
  const rows = [
    ['Presente (he/she)', forms.thirdPerson],
    ['Passado', forms.past],
    ['Particípio', forms.pastParticiple],
    ['Futuro', `will ${lemma}`],
    ['Gerúndio', forms.ing],
  ]
  const voice = canSpeak()
  return (
    <div className="verb-forms">
      <p className="verb-forms-title">
        Conjugação {forms.irregular ? <span className="badge badge-irregular">verbo irregular</span> : <span className="badge">verbo regular</span>}
      </p>
      <dl>
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              {voice
                ? <button className="verb-form-say" onClick={() => speak(value, accent)} aria-label={`Ouvir ${value}`}>🔊 {value}</button>
                : value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
