// Conversion tables for the Medidas cards: shown folded under the answer, so the card keeps only
// the line about its own number. Each guide has the formula, a small table and, when there is a
// well-known one, a trick to convert in your head.

export type GuideId = 'distance' | 'length' | 'height' | 'weight' | 'volume' | 'temperature' | 'speed'

export interface Guide {
  title: string
  formula: string[]
  /** Column titles, then rows. */
  head: [string, string, string?]
  rows: [string, string, string?][]
  trick?: string
}

export const GUIDES: Record<GuideId, Guide> = {
  distance: {
    title: 'Quilômetros e milhas',
    formula: ['milhas × 1,6 = km', 'km × 0,6 ≈ milhas (ou divida por 1,6)'],
    head: ['Milhas', 'Quilômetros'],
    rows: [['1 mi', '1,6 km'], ['3 mi', '5 km'], ['5 mi', '8 km'], ['10 mi', '16 km'], ['26,2 mi (maratona)', '42 km']],
    trick: 'Truque de Fibonacci: na sequência 3, 5, 8, 13, 21, cada número em milhas é quase o seguinte em km (5 mi ≈ 8 km, 8 mi ≈ 13 km).',
  },
  length: {
    title: 'Metros, pés, polegadas e jardas',
    formula: ['1 pé (foot) = 12 polegadas ≈ 30 cm', '1 polegada (inch) ≈ 2,5 cm', '1 jarda (yard) = 3 pés ≈ 91 cm'],
    head: ['Medida', 'Em cm/m'],
    rows: [['1 in', '2,5 cm'], ['1 ft (12 in)', '30 cm'], ['1 yd (3 ft)', '91 cm'], ['3 ft 3 in', '1 m'], ['100 yd (campo de futebol americano)', '91 m']],
    trick: 'A régua escolar de 30 cm tem 1 pé; a polegada é mais ou menos a largura do seu polegar; uma jarda é um passo bem largo.',
  },
  height: {
    title: 'Altura em pés e polegadas',
    formula: ['Nos EUA a altura se diz em pés e polegadas: 5\'9" = five foot nine', 'cada pé ≈ 30,5 cm · cada polegada ≈ 2,5 cm'],
    head: ['Altura', 'Em metros'],
    rows: [['5\'0"', '1,52 m'], ['5\'4"', '1,63 m'], ['5\'7"', '1,70 m'], ['5\'9"', '1,75 m'], ['6\'0"', '1,83 m']],
    trick: 'Comece de 5 pés = 1,52 m e some 2,5 cm para cada polegada a mais.',
  },
  weight: {
    title: 'Quilos e libras',
    formula: ['1 kg ≈ 2,2 libras (pounds, lb)', '1 libra ≈ 450 g'],
    head: ['Quilos', 'Libras'],
    rows: [['0,5 kg', '1,1 lb'], ['1 kg', '2,2 lb'], ['10 kg', '22 lb'], ['50 kg', '110 lb'], ['70 kg', '154 lb']],
    trick: 'kg → libras: dobre e some 10% (70 kg → 140 + 14 = 154 lb). Libras → kg: divida por 2 e tire 10%.',
  },
  volume: {
    title: 'Litros e galões',
    formula: ['1 galão americano (gallon) ≈ 3,8 litros', '1 quart ≈ 1 litro · 1 cup (xícara) ≈ 240 ml'],
    head: ['Medida', 'Em litros'],
    rows: [['1 cup', '0,24 L'], ['1 quart', '0,95 L'], ['1 gal', '3,8 L'], ['10 gal', '38 L'], ['15 gal (tanque de carro)', '57 L']],
    trick: 'Um galão é quase 4 garrafas de 1 litro. O preço da gasolina nos EUA é por galão.',
  },
  temperature: {
    title: 'Celsius e Fahrenheit',
    formula: ['°F = °C × 1,8 + 32', 'De cabeça: °C × 2 + 30 dá perto (20 °C → 70 °F)'],
    head: ['°C', '°F', 'Como é'],
    rows: [['30 °C', '86 °F', 'Quente'], ['20 °C', '68 °F', 'Agradável'], ['10 °C', '50 °F', 'Frio'], ['0 °C', '32 °F', 'Gelo']],
    trick: 'Do poema americano: "30 is hot, 20 is nice, 10 is cold, 0 is ice". Em Fahrenheit: 86 is hot, 68 is nice, 50 is cold, 32 is ice.',
  },
  speed: {
    title: 'Velocidade: km/h e mph',
    formula: ['mph × 1,6 = km/h', 'km/h × 0,6 ≈ mph'],
    head: ['Placa (mph)', 'Em km/h'],
    rows: [['25 mph (bairro)', '40 km/h'], ['30 mph', '50 km/h'], ['55 mph', '90 km/h'], ['65 mph (rodovia)', '105 km/h'], ['75 mph', '120 km/h']],
    trick: 'As placas dos EUA são em milhas por hora: 60 mph ≈ 100 km/h é a referência para lembrar.',
  },
}

/** Which table a Medidas card folds under its answer, by the card id. */
export function guideOf(id: string): GuideId | undefined {
  if (/^(km\d|mi)/.test(id)) return 'distance'
  if (/^(m\d|yd|cm|mm|in|ft)/.test(id)) return 'length'
  if (id.startsWith('h')) return 'height'
  if (/^(kg|lb|g\d)/.test(id)) return 'weight'
  if (/^(l\d|ml|gal)/.test(id)) return 'volume'
  if (/^(c-?\d|f\d)/.test(id)) return 'temperature'
  if (/^(mph|kmh)/.test(id)) return 'speed'
  return undefined
}
