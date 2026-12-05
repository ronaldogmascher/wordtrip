import type { DeckItem } from './deck.ts'
import type { GuideId } from './guides.ts'

// Medidas 2: conversion questions, answered by choosing. After answering, the card shows the
// fact as a short English sentence (read aloud) to memorize, and the conversion table.

const q = (id: string, guide: GuideId, shown: string, choices: string[], words: string, pt: string, tip?: string): DeckItem =>
  ({ id, shown, choices, words, pt, guide, modes: ['quiz'], ...(tip ? { tip } : {}) })

export const CONVERSIONS: DeckItem[] = [
  // Distance
  q('mile-km', 'distance', 'Quantos quilômetros tem uma milha?', ['≈ 1,6 km', '≈ 1 km', '≈ 2,5 km', '≈ 0,6 km'], 'One mile is about one point six kilometers.', 'Uma milha tem cerca de 1,6 quilômetro.'),
  q('km-mile', 'distance', 'Um quilômetro equivale a quantas milhas?', ['≈ 0,6 milha', '≈ 1,6 milha', '≈ 1 milha', '≈ 0,3 milha'], 'One kilometer is about zero point six miles.', 'Um quilômetro tem cerca de 0,6 milha.'),
  q('5k', 'distance', 'Uma corrida de 5 km tem mais ou menos quantas milhas?', ['≈ 3 milhas', '≈ 5 milhas', '≈ 8 milhas', '≈ 2 milhas'], 'A five K race is about three miles.', 'Uma corrida de 5 km tem cerca de 3 milhas.'),
  q('marathon', 'distance', 'Uma maratona (42 km) tem quantas milhas?', ['≈ 26 milhas', '≈ 42 milhas', '≈ 16 milhas', '≈ 66 milhas'], 'A marathon is about twenty-six miles.', 'Uma maratona tem cerca de 26 milhas.'),
  q('gps-mi', 'distance', 'O GPS diz "in half a mile, turn right". Isso é mais ou menos…', ['800 metros', '500 metros', '50 metros', '1,6 km'], 'Half a mile is about eight hundred meters.', 'Meia milha tem cerca de 800 metros.'),
  // Length and height
  q('foot-cm', 'length', 'Quantos centímetros tem um pé (foot)?', ['≈ 30 cm', '≈ 12 cm', '≈ 2,5 cm', '≈ 1 m'], 'One foot is about thirty centimeters.', 'Um pé tem cerca de 30 centímetros.'),
  q('inch-cm', 'length', 'Quantos centímetros tem uma polegada (inch)?', ['≈ 2,5 cm', '≈ 1 cm', '≈ 10 cm', '≈ 30 cm'], 'One inch is about two and a half centimeters.', 'Uma polegada tem cerca de 2,5 centímetros.'),
  q('foot-inch', 'length', 'Um pé tem quantas polegadas?', ['12', '10', '3', '100'], 'There are twelve inches in a foot.', 'Um pé tem 12 polegadas.'),
  q('yard-m', 'length', 'Uma jarda (yard) é mais ou menos…', ['91 cm, quase 1 metro', '30 cm', '1,6 metro', '3 metros'], 'One yard is a little less than a meter.', 'Uma jarda é um pouco menos que um metro.'),
  q('tv-55', 'length', 'Uma TV de 55 polegadas tem a diagonal de quantos centímetros?', ['≈ 140 cm', '≈ 55 cm', '≈ 85 cm', '≈ 220 cm'], 'A fifty-five inch TV is about a hundred and forty centimeters across.', 'Uma TV de 55 polegadas tem cerca de 140 cm na diagonal.'),
  q('height-6ft', 'height', 'Uma pessoa de 6 pés (6\'0") tem mais ou menos…', ['1,83 m', '1,60 m', '2,00 m', '1,72 m'], 'Six feet is about one meter eighty-three.', 'Seis pés são cerca de 1,83 metro.'),
  q('height-170', 'height', 'Você tem 1,70 m. Como fica em pés e polegadas?', ['5\'7"', '6\'2"', '5\'0"', '4\'11"'], 'One meter seventy is about five foot seven.', '1,70 metro é cerca de 5 pés e 7 polegadas.'),
  // Weight
  q('kg-lb', 'weight', 'Um quilo tem quantas libras (pounds)?', ['≈ 2,2 libras', '≈ 0,5 libra', '≈ 1 libra', '≈ 4 libras'], 'One kilo is about two point two pounds.', 'Um quilo tem cerca de 2,2 libras.'),
  q('lb-g', 'weight', 'Uma libra (pound) pesa mais ou menos…', ['450 g', '1 kg', '100 g', '2,2 kg'], 'One pound is about four hundred and fifty grams.', 'Uma libra pesa cerca de 450 gramas.'),
  q('bag-50lb', 'weight', 'A companhia aérea aceita mala de até 50 lb. Isso é mais ou menos…', ['23 kg', '50 kg', '10 kg', '32 kg'], 'Fifty pounds is about twenty-three kilos.', '50 libras são cerca de 23 quilos.'),
  q('me-70kg', 'weight', 'Você pesa 70 kg. O médico americano anota…', ['≈ 154 lb', '≈ 70 lb', '≈ 32 lb', '≈ 210 lb'], 'Seventy kilos is about a hundred and fifty-four pounds.', '70 quilos são cerca de 154 libras.'),
  // Volume
  q('gal-l', 'volume', 'Um galão americano tem quantos litros?', ['≈ 3,8 litros', '≈ 1 litro', '≈ 10 litros', '≈ 0,5 litro'], 'One gallon is about three point eight liters.', 'Um galão tem cerca de 3,8 litros.'),
  q('tank-15gal', 'volume', 'Você colocou 15 galões de gasolina. São mais ou menos…', ['57 litros', '15 litros', '30 litros', '100 litros'], 'Fifteen gallons is about fifty-seven liters.', '15 galões são cerca de 57 litros.'),
  q('quart-l', 'volume', 'Um quart (de leite, de sorvete) é quase…', ['1 litro', '1 galão', '1 xícara', '5 litros'], 'A quart is almost a liter.', 'Um quart é quase um litro.'),
  // Temperature
  q('f75', 'temperature', 'A previsão diz 75 °F. O dia vai estar…', ['Agradável, quase quente', 'Gelado', 'Frio', 'Muito quente, perigoso'], 'Seventy-five degrees Fahrenheit is a nice warm day.', '75 °F é um dia agradável, quentinho.'),
  q('f32', 'temperature', 'O termômetro marca 32 °F. Isso quer dizer que…', ['A água congela (0 °C)', 'Está calor (32 °C)', 'Está agradável', 'A água ferve'], 'Thirty-two degrees Fahrenheit is freezing.', '32 °F é o ponto de congelamento.'),
  q('f50', 'temperature', 'Vai fazer 50 °F. O que você leva?', ['Um casaco: está frio (10 °C)', 'Só camiseta: está calor', 'Roupa de neve: abaixo de zero', 'Roupa de banho'], 'Fifty degrees Fahrenheit is cold. Take a jacket.', '50 °F é frio. Leve um casaco.'),
  q('f86', 'temperature', '86 °F em Miami é…', ['Quente (30 °C)', 'Frio (8 °C)', 'Agradável (20 °C)', 'Gelado (0 °C)'], 'Eighty-six degrees Fahrenheit is hot.', '86 °F é quente.'),
  q('f100', 'temperature', 'Em Las Vegas faz 100 °F. Isso é…', ['Calor forte, quase 38 °C', 'Água fervendo', 'Agradável', 'Frio'], 'A hundred degrees Fahrenheit is very hot.', '100 °F é muito quente.'),
  q('c20', 'temperature', 'Um dia agradável de 20 °C, em Fahrenheit, é…', ['68 °F', '20 °F', '86 °F', '50 °F'], 'Twenty degrees Celsius is sixty-eight degrees Fahrenheit.', '20 °C são 68 °F.'),
  // Speed
  q('sign-50', 'speed', 'Você está a 120 km/h e a placa diz "Speed limit 50 mph". Você está…', ['Acima do limite (50 mph ≈ 80 km/h)', 'Abaixo do limite', 'Exatamente no limite', 'Não dá para saber'], 'Fifty miles per hour is about eighty kilometers per hour.', '50 milhas por hora são cerca de 80 km/h.'),
  q('sign-65', 'speed', 'Na rodovia a placa diz 65 mph. Em km/h isso é…', ['≈ 105 km/h', '≈ 65 km/h', '≈ 40 km/h', '≈ 150 km/h'], 'Sixty-five miles per hour is about a hundred and five kilometers per hour.', '65 mph são cerca de 105 km/h.'),
  q('sign-25', 'speed', 'Num bairro a placa diz 25 mph e você está a 40 km/h. Você está…', ['Mais ou menos no limite', 'Muito acima', 'Muito abaixo', 'Parado'], 'Twenty-five miles per hour is about forty kilometers per hour.', '25 mph são cerca de 40 km/h.'),
  q('mph60', 'speed', '60 mph é a referência para lembrar. Em km/h é…', ['≈ 100 km/h', '≈ 60 km/h', '≈ 160 km/h', '≈ 40 km/h'], 'Sixty miles per hour is about a hundred kilometers per hour.', '60 mph são cerca de 100 km/h.'),
  q('kmh-mph', 'speed', 'Você dirige a 90 km/h. O velocímetro americano mostra…', ['≈ 55 mph', '≈ 90 mph', '≈ 145 mph', '≈ 30 mph'], 'Ninety kilometers per hour is about fifty-five miles per hour.', '90 km/h são cerca de 55 mph.'),
]
