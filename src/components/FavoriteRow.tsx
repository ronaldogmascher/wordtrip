import { Link } from 'react-router-dom'
import type { Sense } from '../content/types.ts'
import type { Accent } from '../db/db.ts'
import type { Light } from '../study/scheduler.ts'
import { LIGHTS } from '../study/lights.ts'
import FavoriteStar from './FavoriteStar.tsx'

// One line of a word list: "grill /ɡrɪl/ grelhar ☆". The word opens its card.

export default function FavoriteRow({ sense, accent, light, link = true }: { sense: Sense; accent: Accent; light?: Light; link?: boolean }) {
  const ipa = accent === 'US' ? sense.ipaUS : sense.ipaUK
  return (
    <li className="favorite-row">
      <span className="favorite-text">
        {light && <span className="favorite-light" title={LIGHTS[light].label} aria-label={LIGHTS[light].label}>{LIGHTS[light].icon}</span>}
        {link
          ? <Link className="favorite-word" to={`/card/${encodeURIComponent(sense.id)}`}>{sense.lemma}</Link>
          : <strong className="favorite-word">{sense.lemma}</strong>}
        {ipa && <span className="favorite-ipa"> /{ipa}/</span>}
        {sense.translationPt && <span className="favorite-pt"> {sense.translationPt}</span>}
      </span>
      <FavoriteStar senseId={sense.id} />
    </li>
  )
}
