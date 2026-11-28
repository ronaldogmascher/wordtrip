// Small flags drawn in SVG: flag emojis don't render on Windows (they show letters like "BR").
import type { Country } from '../content/countries.ts'

const LABEL: Record<Country, string> = {
  BR: 'Português', US: 'Inglês americano', UK: 'Inglês britânico', AR: 'Argentina', CL: 'Chile', BO: 'Bolívia',
  PE: 'Peru', EC: 'Equador', CO: 'Colômbia', PA: 'Panamá', CR: 'Costa Rica', GT: 'Guatemala', MX: 'México', CA: 'Canadá',
}

/** Horizontal (h) or vertical (v) stripes, as [color, weight] pairs. */
const STRIPES: Partial<Record<Country, { dir: 'h' | 'v'; bands: [string, number][] }>> = {
  AR: { dir: 'h', bands: [['#74acdf', 1], ['#fff', 1], ['#74acdf', 1]] },
  BO: { dir: 'h', bands: [['#d52b1e', 1], ['#f9e300', 1], ['#007934', 1]] },
  PE: { dir: 'v', bands: [['#d91023', 1], ['#fff', 1], ['#d91023', 1]] },
  EC: { dir: 'h', bands: [['#ffdd00', 2], ['#034ea2', 1], ['#ed1c24', 1]] },
  CO: { dir: 'h', bands: [['#fcd116', 2], ['#003893', 1], ['#ce1126', 1]] },
  CR: { dir: 'h', bands: [['#002b7f', 1], ['#fff', 1], ['#ce1126', 2], ['#fff', 1], ['#002b7f', 1]] },
  GT: { dir: 'v', bands: [['#4997d0', 1], ['#fff', 1], ['#4997d0', 1]] },
  MX: { dir: 'v', bands: [['#006847', 1], ['#fff', 1], ['#ce1126', 1]] },
  CA: { dir: 'v', bands: [['#d80621', 1], ['#fff', 2], ['#d80621', 1]] },
}

function Stripes({ dir, bands }: { dir: 'h' | 'v'; bands: [string, number][] }) {
  const total = bands.reduce((sum, [, w]) => sum + w, 0)
  const size = dir === 'h' ? 20 : 28
  const starts = bands.map((_, i) => bands.slice(0, i).reduce((sum, [, w]) => sum + w, 0))
  return (
    <>
      {bands.map(([color, w], i) => {
        const start = (starts[i] / total) * size
        const length = (w / total) * size
        return dir === 'h'
          ? <rect key={i} y={start} width="28" height={length} fill={color} />
          : <rect key={i} x={start} width={length} height="20" fill={color} />
      })}
    </>
  )
}

export default function Flag({ country }: { country: Country }) {
  const stripes = STRIPES[country]
  return (
    <svg className="flag" viewBox="0 0 28 20" width="21" height="15" role="img" aria-label={LABEL[country]}>
      {stripes && <Stripes {...stripes} />}
      {country === 'AR' && <circle cx="14" cy="10" r="2.4" fill="#f6b40e" />}
      {(country === 'EC' || country === 'MX') && <circle cx="14" cy="10" r="2.6" fill={country === 'EC' ? '#8b6b2e' : '#8a5a2b'} />}
      {country === 'CA' && <path d="M14 4.5 15.3 7.5 17.5 6.8 16.6 10 18.5 10.6 14.6 13.4 14.6 15.5 13.4 15.5 13.4 13.4 9.5 10.6 11.4 10 10.5 6.8 12.7 7.5z" fill="#d80621" />}
      {country === 'CL' && (
        <>
          <rect width="28" height="20" fill="#d52b1e" />
          <rect width="28" height="10" fill="#fff" />
          <rect width="10" height="10" fill="#0039a6" />
          <circle cx="5" cy="5" r="1.8" fill="#fff" />
        </>
      )}
      {country === 'PA' && (
        <>
          <rect width="28" height="20" fill="#fff" />
          <rect x="14" width="14" height="10" fill="#da121a" />
          <rect y="10" width="14" height="10" fill="#072357" />
          <circle cx="7" cy="5" r="2" fill="#072357" />
          <circle cx="21" cy="15" r="2" fill="#da121a" />
        </>
      )}
      {country === 'BR' && (
        <>
          <rect width="28" height="20" fill="#009c3b" />
          <path d="M14 2.5 25.5 10 14 17.5 2.5 10z" fill="#ffdf00" />
          <circle cx="14" cy="10" r="4.6" fill="#002776" />
          <path d="M9.6 9.2c3-.9 6.1-.5 8.8 1" stroke="#fff" strokeWidth="0.9" fill="none" />
        </>
      )}
      {country === 'US' && (
        <>
          <rect width="28" height="20" fill="#fff" />
          {[0, 2, 4, 6, 8, 10, 12].map((i) => (
            <rect key={i} y={i * (20 / 13)} width="28" height={20 / 13} fill="#b22234" />
          ))}
          <rect width="12" height={(20 / 13) * 7} fill="#3c3b6e" />
        </>
      )}
      {country === 'UK' && (
        <>
          <rect width="28" height="20" fill="#012169" />
          <path d="M0 0 28 20M28 0 0 20" stroke="#fff" strokeWidth="4" />
          <path d="M0 0 28 20M28 0 0 20" stroke="#c8102e" strokeWidth="1.5" />
          <path d="M14 0v20M0 10h28" stroke="#fff" strokeWidth="6" />
          <path d="M14 0v20M0 10h28" stroke="#c8102e" strokeWidth="3.5" />
        </>
      )}
      <rect width="28" height="20" fill="none" stroke="rgba(0,0,0,0.15)" strokeWidth="0.5" rx="1" />
    </svg>
  )
}
