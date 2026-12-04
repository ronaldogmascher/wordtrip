import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import FavoriteStar from '../components/FavoriteStar.tsx'
import Flag from '../components/Flag.tsx'
import LightBadge from '../components/LightBadge.tsx'
import TappableText from '../components/TappableText.tsx'
import VerbFormsTable from '../components/VerbFormsTable.tsx'
import WordChips from '../components/WordChips.tsx'
import WordPopup from '../components/WordPopup.tsx'
import type { Accent } from '../db/db.ts'
import { db } from '../db/db.ts'
import { allExtraWords, extraGroup } from '../favorites/extraWords.ts'
import { useAccent } from '../favorites/useAccent.ts'
import { lightOf } from '../study/scheduler.ts'
import { senseMap } from '../study/session.ts'
import { canSpeak, secondIcon, secondLabel, speak } from '../study/speech.ts'

// A word's card to look at, outside a session (opened from ⭐ Favoritos): the word with both
// pronunciations, the translation, every sentence of the card and the meaning. Nothing here is
// scored and the review schedule doesn't change. Tapping the word opens the Dictionary.

export default function CardView() {
  const { id } = useParams()
  const navigate = useNavigate()
  const accent = useAccent()
  const [lookup, setLookup] = useState<string | null>(null)
  const senseId = id ? decodeURIComponent(id) : ''
  const data = useLiveQuery(async () => {
    const sense = (await senseMap()).get(senseId) ?? allExtraWords().find((s) => s.id === senseId)
    const card = await db.cards.get(`${senseId}#meaning`)
    return { sense, card }
  }, [senseId])
  if (!data) return <section className="screen"><p className="muted">Carregando…</p></section>
  const { sense, card } = data
  const back = <button className="button" onClick={() => navigate(-1)}>Voltar</button>
  if (!sense) return <section className="screen"><div className="card"><p>Card não encontrado.</p>{back}</div></section>

  const other: Accent = accent === 'US' ? 'UK' : 'US'
  const ipa = (a: Accent) => (a === 'US' ? sense.ipaUS : sense.ipaUK)
  const audio = (text: string, a: Accent, label: string, withIpa?: string) => canSpeak() && (
    <span className="inline-audio">
      <button className="icon" onClick={() => speak(text, a, false, withIpa)} aria-label={label}>🔊</button>
      <button className="icon" onClick={() => speak(text, a, true, withIpa)} aria-label={`${label} ${secondLabel().toLowerCase()}`}>{secondIcon()}</button>
    </span>
  )
  const trail = extraGroup(sense.id)

  return (
    <section className="screen">
      {lookup && <WordPopup word={lookup} onClose={() => setLookup(null)} />}
      <div className="card study study-answered">
        <div className="study-meta">
          {trail && <span className="badge">{trail}</span>}
          {card && <LightBadge light={lightOf(card.fsrs)} compact />}
        </div>
        <div className="word-hero">
          <div className="word-hero-line">
            <strong className="lemma tappable" role="button" tabIndex={0} onClick={() => setLookup(sense.lemma)} onKeyDown={(e) => e.key === 'Enter' && setLookup(sense.lemma)} title="Ver no dicionário">{sense.lemma}</strong>
            {ipa(accent) && <span className="ipa">/{ipa(accent)}/</span>}
            {audio(sense.lemma, accent, 'Ouvir a palavra', ipa(accent))}
            <FavoriteStar senseId={sense.id} />
          </div>
          <p className="word-hero-pt">{sense.translationPt}</p>
        </div>
        {ipa(other) && (
          <div className="ipa-row muted">
            <Flag country={other} />
            <span className="ipa">/{ipa(other)}/</span>
            {audio(sense.lemma, other, 'Ouvir a outra pronúncia', ipa(other))}
          </div>
        )}
        {sense.examples.length > 0 && (
          <div className="study-block">
            <span className="block-label">{sense.examples.length === 1 ? 'Na frase' : 'Nas frases'}</span>
            {sense.examples.map((ex, i) => {
              const full = ex.text.replace('____', ex.answer)
              const [before, after] = ex.text.split('____')
              return (
                <div key={i} className="card-view-example">
                  <p className="sentence">
                    <TappableText text={before} onWord={setLookup} />
                    <span className="gap gap-ok">{ex.answer}</span>
                    <TappableText text={after ?? ''} onWord={setLookup} />
                    {audio(full, accent, 'Ouvir a frase')}
                  </p>
                  {ex.pt && <p className="pt-line">{ex.pt}</p>}
                </div>
              )
            })}
          </div>
        )}
        {sense.definition && (
          <div className="study-block">
            <span className="block-label">Significado</span>
            <p className="definition-after"><TappableText text={sense.definition} onWord={setLookup} /></p>
            {sense.definitionPt && <p className="pt-line">{sense.definitionPt}</p>}
          </div>
        )}
        {sense.note && <p className="muted">💬 {sense.note}</p>}
        {sense.forms && <VerbFormsTable lemma={sense.lemma} forms={sense.forms} accent={accent} />}
        {(sense.synonyms.length > 0 || sense.antonym) && (
          <div className="word-related">
            {sense.synonyms.length > 0 && <p><span className="muted">Sinônimos:</span> <WordChips words={sense.synonyms} accent={accent} pos={sense.pos} /></p>}
            {sense.antonym && <p><span className="muted">Antônimo:</span> <WordChips words={[sense.antonym]} accent={accent} pos={sense.pos} /></p>}
          </div>
        )}
        <p className="muted">Só para consultar: abrir o card aqui não muda as revisões. Toque na palavra para ver o dicionário.</p>
        {back}
      </div>
    </section>
  )
}
