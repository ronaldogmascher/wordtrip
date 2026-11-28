import { APP_URL, type ShareCard } from './cards.ts'

// Draws a share card as a 1080×1350 picture (the 4:5 size that WhatsApp and Instagram show well)
// and hands it to the phone's share sheet. Falls back to downloading the picture.

const W = 1080
const H = 1350
const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const lines: string[] = []
  let line = ''
  for (const word of text.split(' ')) {
    const test = line ? `${line} ${word}` : word
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line)
      line = word
    } else line = test
  }
  if (line) lines.push(line)
  return lines
}

export function drawCard(card: ShareCard): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  if (!ctx) return canvas
  const bg = ctx.createLinearGradient(0, 0, W, H)
  bg.addColorStop(0, '#0f766e')
  bg.addColorStop(1, '#134e4a')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, W, H)

  // Postcard panel
  ctx.fillStyle = '#ffffff'
  ctx.beginPath()
  ctx.roundRect(70, 140, W - 140, H - 300, 40)
  ctx.fill()

  ctx.textAlign = 'center'
  ctx.fillStyle = '#ccfbf1'
  ctx.font = `600 40px ${FONT}`
  ctx.fillText('🗺️ WordTrip', W / 2, 95)

  let y = 300
  ctx.font = `150px ${FONT}`
  ctx.fillText(card.emoji, W / 2, y + 40)
  y += 150
  ctx.fillStyle = '#0f766e'
  ctx.font = `700 34px ${FONT}`
  ctx.fillText(card.eyebrow.toUpperCase(), W / 2, y)
  y += 80
  ctx.fillStyle = '#0f172a'
  ctx.font = `800 64px ${FONT}`
  for (const line of wrap(ctx, card.title, W - 240)) {
    ctx.fillText(line, W / 2, y)
    y += 78
  }
  y += 10
  ctx.fillStyle = '#475569'
  ctx.font = `400 40px ${FONT}`
  for (const text of card.lines) {
    for (const line of wrap(ctx, text, W - 260)) {
      ctx.fillText(line, W / 2, y)
      y += 54
    }
  }
  if (card.stats?.length) {
    const cols = 2
    const boxW = (W - 280) / cols
    const boxH = 170
    card.stats.forEach((s, i) => {
      const x = 140 + (i % cols) * (boxW + 0)
      const top = y + 10 + Math.floor(i / cols) * (boxH + 24)
      ctx.fillStyle = '#f0fdfa'
      ctx.beginPath()
      ctx.roundRect(x + 10, top, boxW - 20, boxH, 24)
      ctx.fill()
      ctx.fillStyle = '#0f766e'
      ctx.font = `800 64px ${FONT}`
      ctx.fillText(s.value, x + boxW / 2, top + 85)
      ctx.fillStyle = '#475569'
      ctx.font = `400 32px ${FONT}`
      ctx.fillText(s.label, x + boxW / 2, top + 135)
    })
  }

  ctx.fillStyle = '#ccfbf1'
  ctx.font = `500 34px ${FONT}`
  ctx.fillText('De motorhome até Nova York, aprendendo inglês', W / 2, H - 95)
  ctx.font = `400 28px ${FONT}`
  ctx.fillText(APP_URL.replace(/^https?:\/\//, '').replace(/\/$/, ''), W / 2, H - 50)
  return canvas
}

const toBlob = (canvas: HTMLCanvasElement) => new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'))

export async function shareCard(card: ShareCard): Promise<'shared' | 'downloaded' | 'cancelled'> {
  const blob = await toBlob(drawCard(card))
  if (!blob) return 'cancelled'
  const file = new File([blob], `${card.file}.png`, { type: 'image/png' })
  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], text: card.text })
      return 'shared'
    } catch {
      return 'cancelled'
    }
  }
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = file.name
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
  return 'downloaded'
}
