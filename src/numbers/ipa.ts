import type { Accent } from '../db/db.ts'

// IPA for every word the numbers trail says (numbers, ordinals, times, prices, dates, measures,
// math and colors), so a whole answer can be shown with its pronunciation. [US, UK]; one value = both.

const IPA: Record<string, [string, string?]> = {
  a: ['ə'], and: ['ənd'], is: ['ɪz'], "it's": ['ɪts'], of: ['əv'], the: ['ðə'], to: ['tə'], by: ['baɪ'], or: ['ɔːr', 'ɔː'], oh: ['oʊ', 'əʊ'],
  zero: ['ˈzɪroʊ', 'ˈzɪərəʊ'], one: ['wʌn'], two: ['tuː'], three: ['θriː'], four: ['fɔːr', 'fɔː'], five: ['faɪv'], six: ['sɪks'],
  seven: ['ˈsɛvən'], eight: ['eɪt'], nine: ['naɪn'], ten: ['tɛn'], eleven: ['ɪˈlɛvən'], twelve: ['twɛlv'],
  thirteen: ['ˌθɝːˈtiːn', 'ˌθɜːˈtiːn'], fourteen: ['ˌfɔːrˈtiːn', 'ˌfɔːˈtiːn'], fifteen: ['ˌfɪfˈtiːn'], sixteen: ['ˌsɪksˈtiːn'],
  seventeen: ['ˌsɛvənˈtiːn'], eighteen: ['ˌeɪˈtiːn'], nineteen: ['ˌnaɪnˈtiːn'],
  twenty: ['ˈtwɛnti'], thirty: ['ˈθɝːti', 'ˈθɜːti'], forty: ['ˈfɔːrti', 'ˈfɔːti'], fifty: ['ˈfɪfti'], sixty: ['ˈsɪksti'],
  seventy: ['ˈsɛvənti'], eighty: ['ˈeɪti'], ninety: ['ˈnaɪnti'],
  hundred: ['ˈhʌndrəd'], thousand: ['ˈθaʊzənd'], million: ['ˈmɪljən'], billion: ['ˈbɪljən'], trillion: ['ˈtrɪljən'],
  first: ['fɝːst', 'fɜːst'], second: ['ˈsɛkənd'], third: ['θɝːd', 'θɜːd'], fourth: ['fɔːrθ', 'fɔːθ'], fifth: ['fɪfθ'], sixth: ['sɪksθ'],
  seventh: ['ˈsɛvənθ'], eighth: ['eɪtθ'], ninth: ['naɪnθ'], tenth: ['tɛnθ'], eleventh: ['ɪˈlɛvənθ'], twelfth: ['twɛlfθ'],
  thirteenth: ['ˌθɝːˈtiːnθ', 'ˌθɜːˈtiːnθ'], fourteenth: ['ˌfɔːrˈtiːnθ', 'ˌfɔːˈtiːnθ'], fifteenth: ['ˌfɪfˈtiːnθ'],
  sixteenth: ['ˌsɪksˈtiːnθ'], seventeenth: ['ˌsɛvənˈtiːnθ'], eighteenth: ['ˌeɪˈtiːnθ'], nineteenth: ['ˌnaɪnˈtiːnθ'],
  twentieth: ['ˈtwɛntiəθ'], thirtieth: ['ˈθɝːtiəθ', 'ˈθɜːtiəθ'], hundredth: ['ˈhʌndrədθ'], thousandth: ['ˈθaʊzəndθ'],
  "o'clock": ['əˈklɑːk', 'əˈklɒk'], half: ['hæf', 'hɑːf'], quarter: ['ˈkwɔːrtɚ', 'ˈkwɔːtə'], past: ['pæst', 'pɑːst'],
  minute: ['ˈmɪnɪt'], minutes: ['ˈmɪnɪts'], noon: ['nuːn'], midnight: ['ˈmɪdnaɪt'], midday: ['ˌmɪdˈdeɪ'],
  dollar: ['ˈdɑːlɚ', 'ˈdɒlə'], dollars: ['ˈdɑːlɚz', 'ˈdɒləz'], cent: ['sɛnt'], cents: ['sɛnts'],
  january: ['ˈdʒænjuˌɛri', 'ˈdʒænjuəri'], february: ['ˈfɛbjuˌɛri', 'ˈfɛbruəri'], march: ['mɑːrtʃ', 'mɑːtʃ'], april: ['ˈeɪprəl'],
  may: ['meɪ'], june: ['dʒuːn'], july: ['dʒʊˈlaɪ'], august: ['ˈɔːɡəst'], september: ['sɛpˈtɛmbɚ', 'sɛpˈtɛmbə'],
  october: ['ɑːkˈtoʊbɚ', 'ɒkˈtəʊbə'], november: ['noʊˈvɛmbɚ', 'nəʊˈvɛmbə'], december: ['dɪˈsɛmbɚ', 'dɪˈsɛmbə'],
  meter: ['ˈmiːtɚ', 'ˈmiːtə'], meters: ['ˈmiːtɚz', 'ˈmiːtəz'], metre: ['ˈmiːtɚ', 'ˈmiːtə'], metres: ['ˈmiːtɚz', 'ˈmiːtəz'],
  centimeter: ['ˈsɛntəˌmiːtɚ', 'ˈsɛntɪˌmiːtə'], centimeters: ['ˈsɛntəˌmiːtɚz', 'ˈsɛntɪˌmiːtəz'],
  centimetre: ['ˈsɛntəˌmiːtɚ', 'ˈsɛntɪˌmiːtə'], centimetres: ['ˈsɛntəˌmiːtɚz', 'ˈsɛntɪˌmiːtəz'],
  kilometer: ['kɪˈlɑːmətɚ', 'ˈkɪləˌmiːtə'], kilometers: ['kɪˈlɑːmətɚz', 'ˈkɪləˌmiːtəz'],
  kilometre: ['kɪˈlɑːmətɚ', 'ˈkɪləˌmiːtə'], kilometres: ['kɪˈlɑːmətɚz', 'ˈkɪləˌmiːtəz'],
  liter: ['ˈliːtɚ', 'ˈliːtə'], liters: ['ˈliːtɚz', 'ˈliːtəz'], litre: ['ˈliːtɚ', 'ˈliːtə'], litres: ['ˈliːtɚz', 'ˈliːtəz'],
  gram: ['ɡræm'], grams: ['ɡræmz'], kilogram: ['ˈkɪləɡræm'], kilograms: ['ˈkɪləɡræmz'],
  mile: ['maɪl'], miles: ['maɪlz'], foot: ['fʊt'], feet: ['fiːt'], inch: ['ɪntʃ'], inches: ['ˈɪntʃɪz'],
  pound: ['paʊnd'], pounds: ['paʊndz'], gallon: ['ˈɡælən'], gallons: ['ˈɡælənz'],
  degree: ['dɪˈɡriː'], degrees: ['dɪˈɡriːz'], celsius: ['ˈsɛlsiəs'], fahrenheit: ['ˈfærənhaɪt'],
  plus: ['plʌs'], minus: ['ˈmaɪnəs'], times: ['taɪmz'], divided: ['dɪˈvaɪdɪd'], equals: ['ˈiːkwəlz'], point: ['pɔɪnt'],
  black: ['blæk'], white: ['waɪt'], red: ['rɛd'], blue: ['bluː'], green: ['ɡriːn'], yellow: ['ˈjɛloʊ', 'ˈjɛləʊ'],
  orange: ['ˈɔːrɪndʒ', 'ˈɒrɪndʒ'], pink: ['pɪŋk'], purple: ['ˈpɝːpəl', 'ˈpɜːpəl'], brown: ['braʊn'], gray: ['ɡreɪ'], grey: ['ɡreɪ'],
  beige: ['beɪʒ'], gold: ['ɡoʊld', 'ɡəʊld'], silver: ['ˈsɪlvɚ', 'ˈsɪlvə'], navy: ['ˈneɪvi'], turquoise: ['ˈtɝːkwɔɪz', 'ˈtɜːkwɔɪz'],
  light: ['laɪt'], dark: ['dɑːrk', 'dɑːk'], 'a.m': ['ˌeɪˈɛm'], 'p.m': ['ˌpiːˈɛm'],
  room: ['ruːm'], flight: ['flaɪt'], bus: ['bʌs'], double: ['ˈdʌbəl'], in: ['ɪn'], at: ['æt'], morning: ['ˈmɔːrnɪŋ', 'ˈmɔːnɪŋ'],
  afternoon: ['ˌæftɚˈnuːn', 'ˌɑːftəˈnuːn'], evening: ['ˈiːvnɪŋ'], night: ['naɪt'], floor: ['flɔːr', 'flɔː'], avenue: ['ˈævənuː', 'ˈævənjuː'],
  street: ['striːt'], b: ['biː'], baker: ['ˈbeɪkɚ', 'ˈbeɪkə'], apartment: ['əˈpɑːrtmənt', 'əˈpɑːtmənt'], since: ['sɪns'],
  between: ['bɪˈtwiːn'], from: ['frʌm', 'frɒm'], nineties: ['ˈnaɪntiz'], eighties: ['ˈeɪtiz'], thousands: ['ˈθaʊzəndz'],
  century: ['ˈsɛntʃəri'], hundreds: ['ˈhʌndrədz'], bc: ['ˌbiːˈsiː'], ad: ['ˌeɪˈdiː'], born: ['bɔːrn', 'bɔːn'],
  nickel: ['ˈnɪkəl'], dime: ['daɪm'], bucks: ['bʌks'], quid: ['kwɪd'], p: ['piː'], pence: ['pɛns'], nought: ['nɔːt'],
  yard: ['jɑːrd', 'jɑːd'], yards: ['jɑːrdz', 'jɑːdz'], millimeter: ['ˈmɪləˌmiːtɚ', 'ˈmɪlɪˌmiːtə'], millimeters: ['ˈmɪləˌmiːtɚz', 'ˈmɪlɪˌmiːtəz'],
  millimetre: ['ˈmɪləˌmiːtɚ', 'ˈmɪlɪˌmiːtə'], millimetres: ['ˈmɪləˌmiːtɚz', 'ˈmɪlɪˌmiːtəz'], kilo: ['ˈkiːloʊ', 'ˈkiːləʊ'], kilos: ['ˈkiːloʊz', 'ˈkiːləʊz'],
  milliliters: ['ˈmɪləˌliːtɚz', 'ˈmɪlɪˌliːtəz'], millilitres: ['ˈmɪləˌliːtɚz', 'ˈmɪlɪˌliːtəz'], below: ['bɪˈloʊ', 'bɪˈləʊ'],
  per: ['pɝː', 'pɜː'], hour: ['aʊɚ', 'aʊə'], an: ['ən'], quarters: ['ˈkwɔːrtɚz', 'ˈkwɔːtəz'], fourths: ['fɔːrθs', 'fɔːθs'], thirds: ['θɝːdz', 'θɜːdz'],
  percent: ['pɚˈsɛnt', 'pəˈsɛnt'], squared: ['skwɛrd', 'skweəd'], cubed: ['kjuːbd'], power: ['ˈpaʊɚ', 'ˈpaʊə'], square: ['skwɛr', 'skweə'],
  root: ['ruːt'], cube: ['kjuːb'], average: ['ˈævərɪdʒ'], negative: ['ˈnɛɡətɪv'], x: ['ɛks'], greater: ['ˈɡreɪtɚ', 'ˈɡreɪtə'], than: ['ðæn'],
  more: ['mɔːr', 'mɔː'], less: ['lɛs'], not: ['nɑːt', 'nɒt'], equal: ['ˈiːkwəl'], cubic: ['ˈkjuːbɪk'], area: ['ˈɛriə', 'ˈeəriə'],
  perimeter: ['pəˈrɪmətɚ', 'pəˈrɪmɪtə'], volume: ['ˈvɑːljuːm', 'ˈvɒljuːm'], rectangle: ['ˈrɛktæŋɡəl'], triangle: ['ˈtraɪæŋɡəl'],
  circle: ['ˈsɝːkəl', 'ˈsɜːkəl'], radius: ['ˈreɪdiəs'], diameter: ['daɪˈæmətɚ', 'daɪˈæmɪtə'], angle: ['ˈæŋɡəl'], right: ['raɪt'],
  parallel: ['ˈpærəlɛl'], lines: ['laɪnz'], perpendicular: ['ˌpɝːpənˈdɪkjəlɚ', 'ˌpɜːpənˈdɪkjʊlə'], length: ['lɛŋθ'], width: ['wɪdθ'],
  height: ['haɪt'], depth: ['dɛpθ'], sphere: ['sfɪr', 'sfɪə'], cylinder: ['ˈsɪlɪndɚ', 'ˈsɪlɪndə'], pyramid: ['ˈpɪrəmɪd'], cone: ['koʊn', 'kəʊn'],
  side: ['saɪd'], vertex: ['ˈvɝːtɛks', 'ˈvɜːtɛks'], corner: ['ˈkɔːrnɚ', 'ˈkɔːnə'], edge: ['ɛdʒ'], diagonal: ['daɪˈæɡənəl'],
}

/** IPA of one word, or undefined when the table doesn't have it. */
export function wordIpa(word: string, accent: Accent): string | undefined {
  const entry = IPA[word.toLowerCase()]
  return entry && (accent === 'UK' ? entry[1] ?? entry[0] : entry[0])
}

/**
 * IPA of a whole answer ("six thirty-five, or twenty-five to seven" → "sɪks ˈθɝːti faɪv, ɔːr…"),
 * keeping the commas. Null when a word is missing, so a half-written line is never shown.
 */
export function phraseIpa(text: string, accent: Accent): string | null {
  const parts: string[] = []
  for (const chunk of text.split(/\s*,\s*/)) {
    const words = chunk.split(/[\s-]+/).map((w) => w.replace(/^[^a-zA-Z']+|[^a-zA-Z']+$/g, '')).filter(Boolean)
    const ipa = words.map((w) => wordIpa(w, accent))
    if (ipa.some((i) => i === undefined)) return null
    parts.push(ipa.join(' '))
  }
  return parts.filter(Boolean).join(', ') || null
}
