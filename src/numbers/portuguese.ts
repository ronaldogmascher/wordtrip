// Whole numbers in Portuguese words, shown under the English answer as its translation.

const UNITS = ['zero', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez',
  'onze', 'doze', 'treze', 'quatorze', 'quinze', 'dezesseis', 'dezessete', 'dezoito', 'dezenove']
const TENS = ['', '', 'vinte', 'trinta', 'quarenta', 'cinquenta', 'sessenta', 'setenta', 'oitenta', 'noventa']
const HUNDREDS = ['', 'cento', 'duzentos', 'trezentos', 'quatrocentos', 'quinhentos', 'seiscentos', 'setecentos', 'oitocentos', 'novecentos']
const SCALES: [number, string, string][] = [
  [1_000_000_000_000, 'trilhão', 'trilhões'], [1_000_000_000, 'bilhão', 'bilhões'], [1_000_000, 'milhão', 'milhões'],
]

function belowThousand(n: number): string {
  if (n === 100) return 'cem'
  if (n < 20) return UNITS[n]
  if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? ` e ${UNITS[n % 10]}` : '')
  return HUNDREDS[Math.floor(n / 100)] + (n % 100 ? ` e ${belowThousand(n % 100)}` : '')
}

/** 1985 → "mil novecentos e oitenta e cinco"; 2,000,000 → "dois milhões". */
export function numberToPortuguese(n: number): string {
  if (!Number.isInteger(n) || n < 0) return String(n)
  if (n < 1000) return belowThousand(n)
  const groups: string[] = []
  let rest = n
  for (const [size, one, many] of SCALES) {
    const count = Math.floor(rest / size)
    if (count) groups.push(`${numberToPortuguese(count)} ${count === 1 ? one : many}`)
    rest %= size
  }
  const thousands = Math.floor(rest / 1000)
  if (thousands) groups.push(thousands === 1 ? 'mil' : `${belowThousand(thousands)} mil`)
  rest %= 1000
  if (!rest) return groups.join(' e ')
  // "e" joins the last group when it is below 100 or a round hundred (mil e cem, mil e vinte).
  const last = belowThousand(rest)
  return `${groups.join(' ')}${rest < 100 || rest % 100 === 0 ? ' e ' : ' '}${last}`
}

/** The translation of a card whose answer is a whole number ("1,000" or "1985"), if it is one. */
export function portugueseFor(shown: string): string | undefined {
  const clean = shown.trim()
  if (!/^\d{1,3}(,\d{3})*$|^\d+$/.test(clean)) return undefined
  return numberToPortuguese(Number(clean.replace(/,/g, '')))
}
