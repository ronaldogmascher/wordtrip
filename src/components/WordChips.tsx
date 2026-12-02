import { ipaOf } from '../content/pronounce.ts'
import type { PartOfSpeech } from '../content/types.ts'
import { synonymPt } from '../content/wordPt.ts'
import type { Accent } from '../db/db.ts'
import { canSpeak, speak } from '../study/speech.ts'

/** Words (synonyms, antonyms) with a 🔊 button, their IPA and their Portuguese. */
export default function WordChips({ words, accent, pos }: { words: string[]; accent: Accent; pos: PartOfSpeech }) {
  const voice = canSpeak()
  return (
    <>
      {words.map((word) => {
        const ipa = ipaOf(word, accent)
        const pt = synonymPt(word, pos)
        return (
          <span key={word} className="word-chip">
            {voice ? <button className="say" onClick={() => speak(word, accent)} aria-label={`Ouvir ${word}`}>🔊 {word}</button> : <em>{word}</em>}
            {ipa && <span className="muted word-chip-ipa">/{ipa}/</span>}
            {pt && <span className="word-chip-pt">({pt})</span>}
          </span>
        )
      })}
    </>
  )
}
