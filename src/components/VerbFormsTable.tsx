import type { VerbForms } from '../content/types.ts'
import { formIpa, ipaOf } from '../content/pronounce.ts'
import type { Accent } from '../db/db.ts'
import { canSpeak, speak } from '../study/speech.ts'

/** The verb's forms with their IPA; each one can be heard (🔊) when the browser has a voice. */
export default function VerbFormsTable({ lemma, forms, accent }: { lemma: string; forms: VerbForms; accent: Accent }) {
  const lemmaIpa = ipaOf(lemma, accent)
  const rows: [string, string, string | undefined][] = [
    ['Presente (he/she)', forms.thirdPerson, formIpa(lemma, 'thirdPerson', accent)],
    ['Passado', forms.past, formIpa(lemma, 'past', accent)],
    ['Particípio', forms.pastParticiple, formIpa(lemma, 'pastParticiple', accent)],
    ['Futuro', `will ${lemma}`, lemmaIpa && `wɪl ${lemmaIpa}`],
    ['Gerúndio', forms.ing, formIpa(lemma, 'ing', accent)],
  ]
  const voice = canSpeak()
  return (
    <div className="verb-forms">
      <p className="verb-forms-title">
        Conjugação {forms.irregular ? <span className="badge badge-irregular">verbo irregular</span> : <span className="badge">verbo regular</span>}
      </p>
      <dl>
        {rows.map(([label, value, ipa]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              {voice
                ? <button className="verb-form-say" onClick={() => speak(spoken(value), accent, false, ipa)} aria-label={`Ouvir ${value}`}>🔊 {value}</button>
                : value}
              {ipa && <span className="verb-form-ipa">/{ipa}/</span>}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

/** What the voice reads: "read /red/" → "read", "gotten (US) / got (UK)" → "gotten, got". */
const spoken = (value: string) => value.replace(/\/[^/ ]+\//g, '').replace(/\((US|UK)\)/g, '').split(' / ').map((v) => v.trim()).join(', ')
