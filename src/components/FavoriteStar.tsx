import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../db/db.ts'
import { toggleFavorite } from '../favorites/favorites.ts'

// ☆ / ⭐: stars a word sense for the Favoritos page. The state comes from the database, so every
// star of the same sense changes together.

export default function FavoriteStar({ senseId }: { senseId: string }) {
  const starred = useLiveQuery(async () => !!(await db.favorites.get(senseId)), [senseId])
  return (
    <button
      type="button"
      className={`icon favorite-star${starred ? ' on' : ''}`}
      onClick={() => void toggleFavorite(senseId)}
      aria-pressed={!!starred}
      aria-label={starred ? 'Tirar dos favoritos' : 'Guardar nos favoritos'}
      title={starred ? 'Tirar dos favoritos' : 'Guardar nos favoritos'}
    >
      {starred ? '⭐' : '☆'}
    </button>
  )
}
