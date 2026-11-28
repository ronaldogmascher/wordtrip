import { useState } from 'react'
import type { ShareCard } from '../share/cards.ts'
import { shareCard } from '../share/draw.ts'

/** Turns a card into a picture and opens the share sheet (WhatsApp, Instagram…). */
export default function ShareButton({ card, label = '📤 Compartilhar' }: { card: ShareCard; label?: string }) {
  const [note, setNote] = useState('')
  async function share() {
    const result = await shareCard(card)
    setNote(result === 'downloaded' ? 'Imagem salva. Agora é só enviar no WhatsApp ou postar.' : '')
  }
  return (
    <>
      <button className="button share-button" onClick={() => void share()}>{label}</button>
      {note && <p className="muted">{note}</p>}
    </>
  )
}
