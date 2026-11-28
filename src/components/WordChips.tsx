import { ipaOf } from '../content/pronounce.ts'
import type { Accent } from '../db/db.ts'
import { canSpeak, speak } from '../study/speech.ts'

/** Words (synonyms, antonyms) with a 🔊 button and their IPA. */
export default function WordChips({ words, accent }: { words: string[]; accent: Accent }) {
  const voice = canSpeak()
  return (
    <>
      {words.map((word) => {
        const ipa = ipaOf(word, accent)
        return (
          <span key={word} className="word-chip">
            {voice ? <button className="say" onClick={() => speak(word, accent)} aria-label={`Ouvir ${word}`}>🔊 {word}</button> : <em>{word}</em>}
            {ipa && <span className="muted word-chip-ipa">/{ipa}/</span>}
          </span>
        )
      })}
    </>
  )
}
