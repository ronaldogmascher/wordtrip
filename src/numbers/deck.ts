import { casualPrice, dateToWords, formatPrice, MONTHS_PT, numberToWords, priceToWords, timeToWords, yearToWords } from './words.ts'

// The cards of the numbers trail: every stage is a deck of 30 fixed items (a number, a time, a
// price…), each with its own traffic light, like a shop pack. An item can be asked in up to four
// ways, mixed in every round:
//   read   – see it written (digits, symbols) and pick how it is said;
//   listen – hear it and type it in digits;
//   write  – see it in words and type it in digits;
//   hear   – hear it and pick it among written options (for things that are not typed, like dates).
// `uk` switches to British habits: "and" in numbers, metre/litre, pounds instead of dollars.

export type AskMode = 'read' | 'listen' | 'write' | 'hear'

export interface DeckItem {
  id: string
  /** What the card shows: digits, a time, a price, an expression… */
  shown: string
  /** The answer in words; other ways of saying it come after ", or ". */
  words: string
  /** Read aloud in listening questions (defaults to the first way of saying it). */
  speech?: string
  /** Typed questions: the right answer as shown (defaults to `shown`). */
  typed?: string
  /** Typed questions: whether what was typed is right. */
  check?: (typed: string) => boolean
  /** Typed questions: a note for an answer accepted with a remark (a decimal comma). */
  note?: (typed: string) => string | undefined
  input?: 'numeric' | 'decimal' | 'time' | 'text'
  /** Math listening questions show the expression with "?" while the audio plays. */
  question?: string
  /** The whole thing in digits, shown after answering (math: "4 ÷ 4 = 1"). */
  reveal?: string
  modes: AskMode[]
  tip?: string
  /** For picking close wrong options. */
  value?: number
  /** Wrong options that are classic confusions, in words. */
  confusions?: string[]
}

/** The first way of saying an item ("twelve hundred, or one thousand two hundred" → "twelve hundred"). */
export const mainWords = (words: string) => words.split(', or ')[0]

const digitsOnly = (text: string) => text.replace(/\D/g, '')
const sameDigits = (expected: string) => (t: string) => t.trim() !== '' && digitsOnly(t) === digitsOnly(expected)

const COMMA_NOTE = 'Certo! Só um detalhe: em inglês o decimal usa ponto e o milhar usa vírgula, o contrário do Brasil (US$ 1,299.99 = mil duzentos e noventa e nove dólares e noventa e nove centavos).'

/** A decimal typed with a point (3.05) or, accepted with a note, with a comma (3,05). */
function decimalCheck(expected: string): Pick<DeckItem, 'check' | 'note' | 'input'> {
  const clean = (t: string) => t.trim().replace(/\s/g, '')
  return {
    input: 'decimal',
    check: (t) => clean(t) === expected || clean(t).replace(',', '.') === expected || (expected.startsWith('0.') && clean(t).replace(',', '.') === expected.slice(1)),
    note: (t) => (clean(t).includes(',') ? COMMA_NOTE : undefined),
  }
}

const TEEN_TY = 'Cuidado com o par -teen / -ty: thirTEEN (13) tem a força no fim, THIRty (30) no começo.'

function numberItem(n: number, uk: boolean, extra: Partial<DeckItem> = {}): DeckItem {
  const words = numberToWords(n, uk)
  const confusions: string[] = []
  if (n >= 13 && n <= 19) confusions.push(numberToWords((n - 10) * 10, uk))
  if (n >= 30 && n <= 90 && n % 10 === 0) confusions.push(numberToWords(n / 10 + 10, uk))
  const teenTy = (n >= 13 && n <= 19) || (n >= 30 && n <= 90 && n % 10 === 0)
  return {
    id: `n${n}`, shown: n.toLocaleString('en-US'), words, check: sameDigits(String(n)), input: 'numeric',
    modes: ['read', 'listen', 'write'], value: n, confusions, tip: teenTy ? TEEN_TY : undefined, ...extra,
  }
}

const OH = 'Em números de quarto, voo, ônibus e telefone, cada algarismo se fala separado e o zero vira a letra O: 204 = two oh four. Dois iguais seguidos: double (007 = double oh seven).'

/** A code said digit by digit (room, flight, phone). */
const code = (id: string, shown: string, words: string, value: number): DeckItem => ({
  id, shown, words, check: sameDigits(shown), input: 'numeric', modes: ['read', 'listen', 'write'], value, tip: OH,
})

// Stage 1: 0 to 100 and the hundreds.
const numbers1 = (uk: boolean): DeckItem[] =>
  [0, 3, 7, 8, 11, 12, 13, 30, 14, 40, 15, 50, 16, 60, 17, 70, 18, 80, 19, 90, 22, 35, 48, 99, 100, 200, 300, 500, 900, 1000].map((n) =>
    numberItem(n, uk, n === 100 ? { words: 'one hundred, or a hundred' } : n === 1000 ? { words: 'one thousand, or a thousand', tip: 'thousand = mil. Também se diz "a thousand".' } : {}))

// Stage 2: thousands, millions, billions and the zero said "oh".
function numbers2(uk: boolean): DeckItem[] {
  const big = (n: number, other?: string, tip?: string) => numberItem(n, uk, { words: other ? `${numberToWords(n, uk)}, or ${other}` : numberToWords(n, uk), tip })
  const scale = 'thousand = mil · million = milhão · billion = bilhão (mil milhões) · trillion = trilhão. Em inglês, a vírgula separa os milhares.'
  return [
    big(1200, 'twelve hundred', 'De 1.100 a 1.900 também se fala em centenas: 1,200 = twelve hundred.'),
    big(1500, 'fifteen hundred'), big(2000), big(3250), big(7050), big(10_000), big(12_800), big(45_000), big(60_000),
    big(99_999), big(100_000, 'a hundred thousand'), big(250_000), big(500_000), big(1_000_000, 'a million', scale),
    big(1_500_000, 'one point five million', 'Os grandes arredondados se dizem com point: 1.5 million = one point five million.'),
    big(3_200_000, 'three point two million'), big(1_000_000_000, 'a billion', scale),
    big(7_800_000_000, 'seven point eight billion', 'billion = bilhão. A população do mundo passa de 7.8 billion.'),
    big(1_000_000_000_000, 'a trillion', scale),
    big(101, 'a hundred and one', uk ? undefined : 'Nos EUA o "and" é opcional: one hundred one; no Reino Unido, one hundred and one.'),
    big(305), big(1001),
    code('room204', 'Room 204', 'room two oh four', 204),
    code('flight307', 'Flight 307', 'flight three oh seven', 307),
    code('bus101', 'Bus 101', 'bus one oh one', 101),
    code('phone', '555-0100', 'five five five, oh one double oh', 5550100),
    code('agent', '007', 'double oh seven', 7),
    uk ? code('emergency', '999', 'nine nine nine', 999) : code('emergency', '911', 'nine one one', 911),
    { id: 'half', shown: '0.5', words: uk ? 'nought point five, or zero point five' : 'zero point five, or point five', ...decimalCheck('0.5'), modes: ['read', 'listen', 'write'], value: 0.5, tip: uk ? 'No Reino Unido o zero antes do ponto é "nought".' : 'O zero antes do ponto pode sumir: point five.' },
    { id: 'threeOhFive', shown: '3.05', words: 'three point oh five, or three point zero five', ...decimalCheck('3.05'), modes: ['read', 'listen', 'write'], value: 3.05, tip: 'Depois do point, cada algarismo se fala separado, e o zero pode virar "oh".' },
  ]
}

// Stage 3: times.
function times(): DeckItem[] {
  const tip = 'Dois jeitos: o digital (seven forty-five) e o tradicional (a quarter to eight). half past = e meia · a quarter past = e quinze · a quarter to = quinze para.'
  const clock = (h: number, m: number, i: number): DeckItem => {
    const { digital, traditional } = timeToWords(h, m)
    const shown = `${h}:${String(m).padStart(2, '0')}`
    const words = digital === traditional ? digital : i % 2 ? `${traditional}, or ${digital}` : `${digital}, or ${traditional}`
    return {
      id: `t${h}-${m}`, shown, words, speech: `It's ${mainWords(words)}.`, input: 'time', value: h * 60 + m,
      check: (t) => digitsOnly(t).replace(/^0+/, '') === digitsOnly(shown), modes: ['read', 'listen', 'write'], tip,
    }
  }
  const regular = ([[7, 0], [9, 0], [3, 15], [6, 30], [10, 45], [8, 5], [4, 10], [11, 20], [2, 25], [1, 35], [5, 40], [9, 50], [7, 55], [12, 30],
    [6, 15], [3, 45], [10, 30], [8, 20], [4, 50], [2, 5], [11, 15], [1, 45], [5, 10]] as const).map(([h, m], i) => clock(h, m, i))
  const ampm = 'a.m. = da meia-noite ao meio-dia; p.m. = do meio-dia à meia-noite. Também se diz in the morning, in the afternoon, in the evening e at night.'
  const period = (h: number, m: number, shown: string, words: string): DeckItem => ({
    id: `p${shown}`, shown, words, speech: `It's ${mainWords(words)}.`, input: 'time', value: h * 60 + m + 0.5, typed: `${h}:${String(m).padStart(2, '0')}`,
    check: (t) => digitsOnly(t).replace(/^0+/, '') === `${h}${String(m).padStart(2, '0')}`, modes: ['read', 'listen', 'write'], tip: ampm,
  })
  return [
    ...regular,
    period(7, 0, '7:00 a.m.', 'seven a.m., or seven in the morning'),
    period(3, 0, '3:00 p.m.', 'three p.m., or three in the afternoon'),
    period(8, 0, '8:00 p.m.', 'eight p.m., or eight in the evening'),
    period(11, 0, '11:00 p.m.', 'eleven p.m., or eleven at night'),
    period(6, 30, '6:30 a.m.', 'six thirty a.m., or half past six in the morning'),
    { id: 'noon', shown: '12:00 (meio-dia)', words: 'noon, or midday, or twelve p.m.', speech: "It's noon.", typed: '12:00', input: 'time', value: 720.1,
      check: (t) => ['1200'].includes(digitsOnly(t).padStart(4, '0')), modes: ['read', 'listen'], tip: 'noon (ou midday) = meio-dia.' },
    { id: 'midnight', shown: '00:00 (meia-noite)', words: 'midnight, or twelve a.m.', speech: "It's midnight.", typed: '00:00', input: 'time', value: 0.1,
      check: (t) => digitsOnly(t) !== '' && ['0000', '1200', '2400'].includes(digitsOnly(t).padStart(4, '0')), modes: ['read', 'listen'], tip: 'midnight = meia-noite.' },
  ]
}

// Stage 4: dates (day and month), ordinals, floors and addresses.
function dates1(uk: boolean): DeckItem[] {
  const tip = uk ? 'No Reino Unido: the third of March. A data escrita é como no Brasil: 3/3.' : 'Nos EUA: March third. Cuidado: a data escrita vem com o mês primeiro, 3/7 é 7 de março!'
  const date = (m: number, d: number): DeckItem => ({
    id: `d${m}-${d}`, shown: `${d} de ${MONTHS_PT[m]}`, words: dateToWords(m, d, uk), modes: ['read', 'hear'], value: m * 31 + d, tip,
  })
  const days = ([[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 8], [6, 4], [7, 9], [8, 11], [9, 12], [10, 13], [11, 20], [0, 21], [1, 22], [2, 23], [3, 30],
    [4, 31], [11, 25], [9, 31], [5, 15], [7, 1], [8, 2]] as const).map(([m, d]) => date(m, d))
  const floors = 'Nos EUA o térreo já é o first floor; no Reino Unido o térreo é o ground floor e o first floor é o 1º andar.'
  const ordinal = (n: number, shown: string, words: string, tip: string): DeckItem => ({ id: `o${n}`, shown, words, modes: ['read', 'hear'], value: 1000 + n, tip })
  const address = 'Número de endereço se diz em pares: 1600 = sixteen hundred, 221 = two twenty-one, 1408 = fourteen oh eight.'
  return [
    ...days,
    ordinal(1, '1st floor', 'the first floor', floors), ordinal(2, '2nd floor', 'the second floor', floors),
    ordinal(3, '3rd floor', 'the third floor', floors), ordinal(12, '12th floor', 'the twelfth floor', floors),
    ordinal(5, '5th Avenue', 'Fifth Avenue', 'Os ordinais também dão nome a ruas e avenidas: 5th = fifth.'),
    ordinal(21, '21st Street', 'Twenty-first Street', 'Os ordinais terminados em 1 (exceto 11) usam -st: 21st = twenty-first.'),
    ordinal(221, '221B Baker Street', 'two twenty-one B Baker Street', address),
    ordinal(1408, 'Apt. 1408', 'apartment fourteen oh eight', address),
  ]
}

// Stage 5: years, decades, centuries, BC and AD.
function years(uk: boolean): DeckItem[] {
  const tip = 'Os anos se dizem em pares: 1985 = nineteen eighty-five. O zero no meio vira a letra O: 1905 = nineteen oh five. De 2000 a 2009: two thousand (and) five.'
  const year = (y: number, other?: string): DeckItem => ({
    id: `y${y}`, shown: String(y), words: other ? `${yearToWords(y, uk)}, or ${other}` : yearToWords(y, uk), speech: `In ${yearToWords(y, uk)}.`,
    check: sameDigits(String(y)), input: 'numeric', modes: ['read', 'listen', 'write'], value: y, tip,
  })
  const phrase = (id: string, shown: string, words: string, value: number, tip: string): DeckItem => ({ id, shown, words, modes: ['read', 'hear'], value, tip })
  const decade = 'Décadas: the 1990s = the nineteen nineties; the \'80s = the eighties.'
  const century = 'Séculos com ordinal: século XIX = the nineteenth century (os anos 1800).'
  const era = 'BC (antes de Cristo) vem depois do número; AD (depois de Cristo) vem antes. Hoje também se usa BCE e CE.'
  return [
    year(1905), year(1950), year(1985), year(1999), year(2000), year(2005), year(2010, numberToWords(2010, uk)), year(2026),
    year(1800), year(1492), year(1776), year(1822), year(1500), year(1969), year(2008),
    phrase('since', 'since 1940', 'since nineteen forty', 1940.5, 'since = desde: since 1940 = desde 1940.'),
    phrase('between', 'between 1650 and 1710', 'between sixteen fifty and seventeen ten', 1650.5, 'between … and … = entre … e …'),
    phrase('fromTo', 'from 1914 to 1918', 'from nineteen fourteen to nineteen eighteen', 1914.5, 'from … to … = de … a …'),
    phrase('90s', 'in the 1990s', 'in the nineteen nineties', 1990.5, decade),
    phrase('80s', "the '80s", 'the eighties', 1980.5, decade),
    phrase('2000s', 'the 2000s', 'the two thousands', 2000.5, 'the 2000s = os anos 2000 (the two thousands).'),
    phrase('c19', 'século XIX', 'the nineteenth century', 1800.5, century),
    phrase('c21', 'século XXI', 'the twenty-first century', 2000.6, century),
    phrase('c16', 'século XVI', 'the sixteenth century', 1500.5, century),
    phrase('1500s', 'the 1500s', 'the fifteen hundreds', 1500.6, 'the 1500s = os anos 1500 (the fifteen hundreds), o mesmo que o século XVI.'),
    phrase('bc500', '500 BC', 'five hundred BC', -500, era),
    phrase('ad79', 'AD 79', 'AD seventy-nine', 79, era),
    phrase('bc44', '44 BC', 'forty-four BC', -44, era),
    phrase('july4', uk ? '4 July 1776' : 'July 4, 1776', uk ? 'the fourth of July, seventeen seventy-six' : 'July fourth, seventeen seventy-six', 1776.5, 'Data completa: o dia como ordinal e o ano em pares.'),
    phrase('born', 'born in 1958', 'born in nineteen fifty-eight', 1958, 'born in = nasceu em.'),
  ]
}

// Stage 6: prices, in the currency of the accent.
function prices(uk: boolean): DeckItem[] {
  const symbol = uk ? '£' : '$'
  const tip = uk
    ? 'pound = libra, pence (ou só "p") = centavos. No dia a dia: £12.99 = twelve ninety-nine.'
    : 'dollar = dólar, cent = centavo. No dia a dia: $12.99 = twelve ninety-nine, sem falar a moeda.'
  const coins = uk ? tip : 'Moedas nos EUA: a nickel = 5¢, a dime = 10¢, a quarter = 25¢.'
  const price = (cents: number, kind: 'full' | 'casual' = 'full', extra?: string): DeckItem => {
    const full = priceToWords(cents, uk)
    const casual = casualPrice(cents, uk)
    const words = [kind === 'casual' ? casual : full, kind === 'casual' ? full : undefined, extra].filter(Boolean).join(', or ')
    const shown = formatPrice(cents, uk)
    return {
      id: `c${cents}`, shown, words, speech: kind === 'casual' ? `It's ${casual}.` : `It costs ${full}.`, value: cents,
      check: (t) => parsePriceText(t) === cents, note: (t) => (/,\d{1,2}$/.test(t.trim()) || /\.\d{3}$/.test(t.trim()) ? COMMA_NOTE : undefined),
      input: 'decimal', modes: ['read', 'listen', 'write'], tip: cents < 100 ? coins : tip,
    }
  }
  return [
    price(99), price(50), price(5, 'full', uk ? 'five pence' : 'a nickel'), price(25, 'full', uk ? 'twenty-five pence' : 'a quarter'),
    price(10, 'full', uk ? 'ten pence' : 'a dime'), price(75), price(100), price(125, 'casual'), price(250, 'casual'), price(350, 'casual'),
    price(499, 'casual'), price(699, 'casual'), price(999, 'casual'), price(1050, 'casual'), price(1299, 'casual'), price(1500),
    price(1995, 'casual'), price(2000, 'full', uk ? 'twenty quid' : 'twenty bucks'), price(2550, 'casual'), price(4999, 'casual'), price(8000),
    price(9999, 'casual'), price(12_000), price(20_000), price(24_999, 'casual'), price(100_000), price(150_000), price(249_900),
    price(1_200_000), price(3_500_000),
  ].map((item) => (item.id === 'c2000' ? { ...item, tip: uk ? 'quid = libra, na gíria.' : `bucks = dólares, na gíria. ${symbol}20 = twenty bucks.` } : item))
}

/** "$1,299.99", "1299.99", "1299,99", "1.299,99" or "12" as cents. */
function parsePriceText(text: string): number | null {
  const t = text.replace(/[$£\s]/g, '')
  let normalized: string
  if (/^\d{1,3}(,\d{3})+(\.\d{1,2})?$/.test(t)) normalized = t.replace(/,/g, '')
  else if (/^\d{1,3}(\.\d{3})+(,\d{1,2})?$/.test(t)) normalized = t.replace(/\./g, '').replace(',', '.')
  else normalized = t.replace(',', '.')
  if (!/^\d*(\.\d{1,2})?$/.test(normalized) || normalized === '' || normalized === '.') return null
  const [whole, frac = ''] = normalized.split('.')
  return Number(whole || 0) * 100 + Number(frac.padEnd(2, '0'))
}

// Stage 7: measures, with the conversion both ways on every card.
function measures(uk: boolean): DeckItem[] {
  const spell = (text: string) => (uk ? text.replace(/meter/g, 'metre').replace(/liter/g, 'litre') : text)
  const m = (id: string, shown: string, words: string, tip: string, value: number): DeckItem => ({ id, shown, words: spell(words), modes: ['read', 'hear'], value, tip })
  const km = '1 km ≈ 0,62 milha · 1 milha ≈ 1,6 km'
  const length = '1 m ≈ 3,3 pés (feet) · 1 pé ≈ 30 cm · 1 polegada (inch) ≈ 2,5 cm · 1 jarda (yard) ≈ 91 cm'
  const weight = '1 kg ≈ 2,2 libras (pounds) · 1 libra ≈ 450 g'
  const volume = '1 litro ≈ 0,26 galão · 1 galão (EUA) ≈ 3,8 litros'
  const temp = '°F = °C × 1,8 + 32 · 0 °C = 32 °F · 100 °C = 212 °F'
  const hundred = (rest: string) => `a hundred ${rest}, or one hundred ${rest}`
  return [
    m('km5', '5 km', 'five kilometers', `5 km ≈ 3,1 milhas · ${km}`, 5),
    m('km3', '3 km', 'three kilometers', `3 km ≈ 1,9 milha · ${km}`, 3),
    m('km2.5', '2.5 km', 'two and a half kilometers, or two point five kilometers', `2,5 km ≈ 1,6 milha · ${km}`, 2.5),
    m('km5.6', '5.6 km', 'five kilometers and six hundred meters, or five point six kilometers', `5,6 km ≈ 3,5 milhas · ${km}`, 5.6),
    m('km1.2', '1.2 km', 'one point two kilometers', `1,2 km ≈ 0,75 milha · ${km}`, 1.2),
    m('mi10', '10 mi', 'ten miles', `10 milhas ≈ 16 km · ${km}`, 10),
    m('mi0.5', '0.5 mi', 'half a mile', `meia milha ≈ 800 m · ${km}`, 0.5),
    m('m100', '100 m', hundred('meters'), `100 m ≈ 109 jardas · ${length}`, 100),
    m('yd100', '100 yd', hundred('yards'), `100 jardas ≈ 91 m · ${length}`, 101),
    m('m1', '1 m', 'one meter', `1 m ≈ 3,3 pés · ${length}`, 1),
    m('cm30', '30 cm', 'thirty centimeters', `30 cm ≈ 1 pé (12 polegadas) · ${length}`, 30),
    m('mm5', '5 mm', 'five millimeters', `5 mm ≈ 0,2 polegada · 1 polegada ≈ 25 mm`, 5.01),
    m('in12', '12 in', 'twelve inches', `12 polegadas = 1 pé ≈ 30 cm · ${length}`, 12),
    m('ft6', '6 ft', 'six feet', `6 pés ≈ 1,83 m · ${length}`, 6),
    m('h1.75', '1.75 m (altura)', 'one meter seventy-five, or one point seven five meters', 'Altura: 1,75 m ≈ 5 pés e 9 polegadas (5\'9"). Nos EUA a altura se diz em pés e polegadas.', 1.75),
    m('h5-10', '5\'10" (altura)', 'five foot ten, or five feet ten inches', 'Altura: 5\'10" ≈ 1,78 m. 1 pé ≈ 30 cm · 1 polegada ≈ 2,5 cm.', 5.1),
    m('kg70', '70 kg', 'seventy kilos, or seventy kilograms', `Peso: 70 kg ≈ 154 libras · ${weight}`, 70),
    m('lb150', '150 lb', 'a hundred and fifty pounds', `Peso: 150 libras ≈ 68 kg · ${weight}`, 150),
    m('g500', '500 g', 'five hundred grams', `500 g ≈ 1,1 libra · ${weight}`, 500),
    m('lb2', '2 lb', 'two pounds', `2 libras ≈ 0,9 kg · ${weight}`, 2),
    m('l1', '1 L', 'one liter, or a liter', `1 litro ≈ 0,26 galão · ${volume}`, 1.01),
    m('l1.5', '1.5 L', 'one and a half liters, or one point five liters', `1,5 litro ≈ 0,4 galão · ${volume}`, 1.5),
    m('ml250', '250 ml', `${numberToWords(250, uk)} milliliters`, '250 ml ≈ 1 xícara · 1 litro = 1.000 ml', 250),
    m('gal10', '10 gal', 'ten gallons', `10 galões ≈ 38 litros · ${volume}`, 10.01),
    m('c25', '25 °C', 'twenty-five degrees Celsius', `25 °C ≈ 77 °F · ${temp}`, 25),
    m('f32', '32 °F', 'thirty-two degrees Fahrenheit', `32 °F = 0 °C (a água congela) · ${temp}`, 32),
    m('c-5', '−5 °C', 'minus five degrees Celsius, or five below zero', `−5 °C ≈ 23 °F · ${temp}`, -5),
    m('f100', '100 °F', 'a hundred degrees Fahrenheit', `100 °F ≈ 38 °C (calorão!) · ${temp}`, 100.1),
    m('mph60', '60 mph', 'sixty miles per hour, or sixty miles an hour', `60 mph ≈ 97 km/h · ${km}`, 60),
    m('kmh100', '100 km/h', 'a hundred kilometers per hour, or a hundred kilometers an hour', `100 km/h ≈ 62 mph · ${km}`, 100.2),
  ]
}

const MATH_TIP = 'plus = mais · minus = menos · times (ou multiplied by) = vezes · divided by = dividido por · is (ou equals) = é igual a'

/** "3 + 4 = 7": shown with digits, said in words, asked by sound or in words. */
function sum(a: string, words: string, result: string, opts: { tip?: string; uk?: boolean } = {}): DeckItem {
  const said = mainWords(words).replace(/ is [^,]+$/, '')
  return {
    id: `m${a}`, shown: `${a} = ${result}`, words, speech: `What is ${said}?`, question: `${a} = ?`, reveal: `${a} = ${result}`,
    typed: result, check: sameDigits(result), input: 'numeric', modes: ['read', 'listen', 'write'],
    value: Number(result.replace(/,/g, '')), tip: opts.tip ?? MATH_TIP,
  }
}

// Stage 8: easy spoken math, with the hundreds, and fractions.
function math1(uk: boolean): DeckItem[] {
  const w = (n: number) => numberToWords(n, uk)
  const op = (a: number, sym: string, word: string, b: number, r: number) => sum(`${a.toLocaleString('en-US')} ${sym} ${b}`, `${w(a)} ${word} ${w(b)} is ${w(r)}`, r.toLocaleString('en-US'))
  const fraction = 'Frações: ½ = a half · ⅓ = a third · ¼ = a quarter (ou a fourth) · ¾ = three quarters · ⅔ = two thirds.'
  const frac = (id: string, shown: string, words: string, value: number): DeckItem => ({ id, shown, words, modes: ['read', 'hear'], value, tip: fraction })
  return [
    op(2, '+', 'plus', 3, 5), op(7, '+', 'plus', 8, 15), op(10, '+', 'plus', 20, 30), op(15, '+', 'plus', 5, 20), op(100, '+', 'plus', 200, 300),
    op(250, '+', 'plus', 250, 500), op(9, '−', 'minus', 4, 5), op(20, '−', 'minus', 7, 13), op(50, '−', 'minus', 15, 35), op(100, '−', 'minus', 1, 99),
    op(1000, '−', 'minus', 100, 900), op(3, '×', 'times', 4, 12), op(5, '×', 'times', 5, 25), op(2, '×', 'times', 8, 16), op(10, '×', 'times', 10, 100),
    op(3, '×', 'times', 100, 300), op(6, '×', 'times', 2, 12), op(12, '÷', 'divided by', 3, 4), op(20, '÷', 'divided by', 4, 5),
    op(100, '÷', 'divided by', 10, 10), op(600, '÷', 'divided by', 2, 300), op(9, '÷', 'divided by', 3, 3), op(4, '÷', 'divided by', 4, 1),
    frac('half', '½', 'a half, or one half', 0.5), frac('third', '⅓', 'a third, or one third', 0.33), frac('quarter', '¼', 'a quarter, or one fourth', 0.25),
    frac('threeQuarters', '¾', 'three quarters, or three fourths', 0.75), frac('twoThirds', '⅔', 'two thirds', 0.66),
    sum('½ × 10', 'half of ten is five', '5', { tip: fraction }), sum('¼ × 100', 'a quarter of a hundred is twenty-five', '25', { tip: fraction }),
  ]
}

// Stage 9: percentages, powers, roots, averages, decimals and signs.
function math2(uk: boolean): DeckItem[] {
  const w = (n: number) => numberToWords(n, uk)
  const powers = 'x² = x squared · x³ = x cubed · 2⁵ = two to the power of five (ou two to the fifth)'
  const roots = '√ = the square root of · ∛ = the cube root of'
  const pct = 'percent = por cento: 10% = ten percent.'
  const sign = (id: string, shown: string, words: string, value: number, tip: string): DeckItem => ({ id, shown, words, modes: ['read', 'hear'], value, tip })
  const signs = '> greater than (maior que) · < less than (menor que) · ≠ not equal to (diferente de) · = equals (igual a)'
  return [
    sum('10% of 50', 'ten percent of fifty is five', '5', { tip: pct }),
    sum('50% of 80', 'fifty percent of eighty is forty', '40', { tip: pct }),
    sum('25% of 200', `twenty-five percent of ${w(200)} is fifty`, '50', { tip: pct }),
    sign('pct100', '100%', 'a hundred percent, or one hundred percent', 100, pct),
    { ...sign('pct15', '15%', 'fifteen percent', 15, pct), check: sameDigits('15'), typed: '15', input: 'numeric', modes: ['read', 'hear', 'listen'] },
    sum('3²', 'three squared is nine', '9', { tip: powers }), sum('5²', 'five squared is twenty-five', '25', { tip: powers }),
    sum('10²', 'ten squared is one hundred', '100', { tip: powers }), sum('2³', 'two cubed is eight', '8', { tip: powers }),
    sum('3³', 'three cubed is twenty-seven', '27', { tip: powers }),
    sum('10³', 'ten cubed is one thousand, or ten to the power of three is one thousand', '1,000', { tip: powers }),
    sum('2⁴', 'two to the power of four is sixteen, or two to the fourth is sixteen', '16', { tip: powers }),
    sum('2⁵', 'two to the power of five is thirty-two', '32', { tip: powers }),
    sum('√9', 'the square root of nine is three', '3', { tip: roots }), sum('√16', 'the square root of sixteen is four', '4', { tip: roots }),
    sum('√100', 'the square root of one hundred is ten', '10', { tip: roots }), sum('∛8', 'the cube root of eight is two', '2', { tip: roots }),
    sum('∛27', 'the cube root of twenty-seven is three', '3', { tip: roots }),
    sum('média de 2, 4 e 6', 'the average of two, four and six is four', '4', { tip: 'average = média.' }),
    sum('média de 10 e 20', 'the average of ten and twenty is fifteen', '15', { tip: 'average = média.' }),
    { id: 'd1.5', shown: '1.5', words: 'one point five', ...decimalCheck('1.5'), modes: ['read', 'listen', 'write'], value: 1.5, tip: 'O decimal se lê com point, e cada algarismo depois dele separado.' },
    { id: 'd0.25', shown: '0.25', words: uk ? 'nought point two five, or zero point two five' : 'zero point two five, or point two five', ...decimalCheck('0.25'), modes: ['read', 'listen', 'write'], value: 0.25, tip: 'Depois do point, um algarismo por vez: point two five (não "point twenty-five").' },
    { id: 'd3.14', shown: '3.14', words: 'three point one four', ...decimalCheck('3.14'), modes: ['read', 'listen', 'write'], value: 3.14, tip: 'π (pi) ≈ three point one four.' },
    sign('neg3', '−3', 'minus three, or negative three', -3, 'Números negativos: minus ou negative.'),
    sign('neg5-8', '5 − 8 = −3', 'five minus eight is minus three', -3.1, 'Números negativos: minus ou negative.'),
    sign('x7', 'x = 7', 'x equals seven', 7, signs), sign('ratio', '1:2', 'one to two', 0.5, 'Proporção: 1:2 = one to two.'),
    sign('gt', '3 > 2', 'three is greater than two, or three is more than two', 3.2, signs), sign('lt', '2 < 5', 'two is less than five', 2.5, signs),
    sign('ne', '7 ≠ 8', 'seven is not equal to eight', 7.8, signs),
  ]
}

// Stage 10: geometry words and areas.
function geometry(uk: boolean): DeckItem[] {
  const spell = (text: string) => (uk ? text.replace(/\bmeters\b/g, 'metres') : text)
  const shapes = 'Formas: square (quadrado), rectangle (retângulo), triangle (triângulo), circle (círculo).'
  const solids = 'Sólidos: cube (cubo), sphere (esfera), cylinder (cilindro), pyramid (pirâmide), cone (cone).'
  const sizes = 'Medidas: length (comprimento), width (largura), height (altura), depth (profundidade).'
  const parts = 'Partes: side (lado), edge (aresta), vertex ou corner (vértice), angle (ângulo).'
  const g = (id: string, shown: string, words: string, tip: string, value: number): DeckItem => ({ id, shown, words: spell(words), modes: ['read', 'hear'], value, tip })
  return [
    g('m2', '20 m²', 'twenty square meters', 'm² = square meters (metros quadrados).', 1), g('m3', '3 m³', 'three cubic meters', 'm³ = cubic meters (metros cúbicos).', 2),
    g('by', '5 m × 4 m (sala)', 'five by four meters', 'Dimensões: 5 × 4 = five by four.', 3),
    g('area', 'área', 'area', 'area = área · perimeter = perímetro · volume = volume.', 4), g('perimeter', 'perímetro', 'perimeter', 'area = área · perimeter = perímetro.', 5),
    g('volume', 'volume', 'volume', 'volume = volume.', 6), g('square', 'quadrado', 'square', shapes, 7), g('rectangle', 'retângulo', 'rectangle', shapes, 8),
    g('triangle', 'triângulo', 'triangle', shapes, 9), g('circle', 'círculo', 'circle', shapes, 10), g('radius', 'raio', 'radius', 'radius = raio · diameter = diâmetro.', 11),
    g('diameter', 'diâmetro', 'diameter', 'radius = raio · diameter = diâmetro.', 12), g('angle', 'ângulo', 'angle', parts, 13),
    g('right', 'ângulo reto (90°)', 'a right angle, or ninety degrees', 'right angle = ângulo reto.', 14), g('deg45', '45°', 'forty-five degrees', 'Ângulos se dizem em degrees.', 15),
    g('parallel', 'linhas paralelas', 'parallel lines', 'parallel = paralelo · perpendicular = perpendicular.', 16),
    g('perpendicular', 'perpendicular', 'perpendicular', 'parallel = paralelo · perpendicular = perpendicular.', 17),
    g('length', 'comprimento', 'length', sizes, 18), g('width', 'largura', 'width', sizes, 19), g('height', 'altura', 'height', sizes, 20), g('depth', 'profundidade', 'depth', sizes, 21),
    g('cube', 'cubo', 'cube', solids, 22), g('sphere', 'esfera', 'sphere', solids, 23), g('cylinder', 'cilindro', 'cylinder', solids, 24),
    g('pyramid', 'pirâmide', 'pyramid', solids, 25), g('cone', 'cone', 'cone', solids, 26), g('side', 'lado', 'side', parts, 27),
    g('vertex', 'vértice', 'vertex, or corner', parts, 28), g('edge', 'aresta', 'edge', parts, 29), g('diagonal', 'diagonal', 'diagonal', 'diagonal = diagonal.', 30),
  ]
}

/** The 30 cards of each stage, by stage id. */
export const DECKS: Record<string, (uk: boolean) => DeckItem[]> = {
  numbers1, numbers2, times: () => times(), dates: dates1, years, prices, measures, math1, math2, geometry,
}

