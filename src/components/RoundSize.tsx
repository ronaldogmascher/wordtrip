// How many questions a free practice round has: at least 10 (or all there are, when fewer), up
// to everything available right now. Generated rounds (numbers, grammar) stop at FREE_CAP.

import { clampSize, FREE_MIN } from './roundSize.ts'

export default function RoundSize({ value, max, unit, onChange }: { value: number; max: number; unit: string; onChange: (n: number) => void }) {
  const min = Math.min(FREE_MIN, max)
  const size = clampSize(value, max)
  if (max <= min) return <p className="muted">{max} {unit} disponíveis agora.</p>
  return (
    <div className="round-size">
      <h2>Quantidade</h2>
      <div className="round-size-row">
        <button className="button" aria-label="Menos" disabled={size <= min} onClick={() => onChange(Math.max(min, size - 5))}>−</button>
        <input type="range" min={min} max={max} value={size} onChange={(e) => onChange(Number(e.target.value))} aria-label={`Quantidade de ${unit}`} />
        <button className="button" aria-label="Mais" disabled={size >= max} onClick={() => onChange(Math.min(max, size + 5))}>+</button>
      </div>
      <p className="muted"><strong>{size}</strong> {unit} (de {min} a {max}, o que há disponível agora)</p>
    </div>
  )
}
