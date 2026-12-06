import { allCities } from './en/journey.ts'
import { phase01 } from './en/phases/01-santo-andre.ts'
import { phase02 } from './en/phases/02-sao-paulo.ts'
import { phase03 } from './en/phases/03-rio.ts'
import { phase04 } from './en/phases/04-ouro-preto.ts'
import { phase05 } from './en/phases/05-salvador.ts'
import { phase06 } from './en/phases/06-lencois.ts'
import { phase07 } from './en/phases/07-noronha.ts'
import { phase08 } from './en/phases/08-manaus.ts'
import { phase09 } from './en/phases/09-pantanal.ts'
import { phase10 } from './en/phases/10-bonito.ts'
import { phase11 } from './en/phases/11-balneario.ts'
import { phase12 } from './en/phases/12-foz.ts'
import { phase13 } from './en/phases/13-buenos-aires.ts'
import { phase14 } from './en/phases/14-bariloche.ts'
import { phase15 } from './en/phases/15-patagonia.ts'
import { phase16 } from './en/phases/16-santiago.ts'
import { phase17 } from './en/phases/17-atacama.ts'
import { phase18 } from './en/phases/18-uyuni.ts'
import { phase19 } from './en/phases/19-machu-picchu.ts'
import { phase20 } from './en/phases/20-lima.ts'
import { phase21 } from './en/phases/21-galapagos.ts'
import { phase22 } from './en/phases/22-medellin.ts'
import { phase23 } from './en/phases/23-cartagena.ts'
import { phase24 } from './en/phases/24-panama.ts'
import { phase25 } from './en/phases/25-costa-rica.ts'
import { phase26 } from './en/phases/26-tikal.ts'
import { phase27 } from './en/phases/27-cancun.ts'
import { phase28 } from './en/phases/28-tulum.ts'
import { phase29 } from './en/phases/29-cidade-do-mexico.ts'
import { phase30 } from './en/phases/30-acapulco.ts'
import { phase31 } from './en/phases/31-houston.ts'
import { phase32 } from './en/phases/32-san-antonio.ts'
import { phase33 } from './en/phases/33-nova-orleans.ts'
import { phase34 } from './en/phases/34-miami.ts'
import { phase35 } from './en/phases/35-key-west.ts'
import { phase36 } from './en/phases/36-orlando.ts'
import { phase37 } from './en/phases/37-nashville.ts'
import { phase38 } from './en/phases/38-memphis.ts'
import { phase39 } from './en/phases/39-santa-fe.ts'
import { phase40 } from './en/phases/40-grand-canyon.ts'
import { phase41 } from './en/phases/41-monument-valley.ts'
import { phase42 } from './en/phases/42-las-vegas.ts'
import { phase43 } from './en/phases/43-san-diego.ts'
import { phase44 } from './en/phases/44-los-angeles.ts'
import { phase45 } from './en/phases/45-big-sur.ts'
import { phase46 } from './en/phases/46-san-francisco.ts'
import { phase47 } from './en/phases/47-yosemite.ts'
import { phase48 } from './en/phases/48-portland.ts'
import { phase49 } from './en/phases/49-seattle.ts'
import { phase50 } from './en/phases/50-vancouver.ts'
import { phase51 } from './en/phases/51-anchorage.ts'
import { phase52 } from './en/phases/52-denali.ts'
import { phase53 } from './en/phases/53-juneau.ts'
import { phase54 } from './en/phases/54-yukon.ts'
import { packs } from './en/packs/index.ts'
import { EXTRA_EXAMPLES } from './en/examples/index.ts'
import type { City, Pack, Phase, Sense } from './types.ts'

export const phases: Phase[] = [phase01, phase02, phase03, phase04, phase05, phase06, phase07, phase08, phase09, phase10, phase11, phase12, phase13, phase14, phase15, phase16, phase17, phase18, phase19, phase20, phase21, phase22, phase23, phase24, phase25, phase26, phase27, phase28, phase29, phase30, phase31, phase32, phase33, phase34, phase35, phase36, phase37, phase38, phase39, phase40, phase41, phase42, phase43, phase44, phase45, phase46, phase47, phase48, phase49, phase50, phase51, phase52, phase53, phase54]
export const cities = allCities
export { packs }

/** The cities of one leg (same level), in order: the last one is the border. */
export const legOf = (city: City, route: City[] = cities) => route.filter((c) => c.cefr === city.cefr)

/** Every card of a city: its words, then its everyday phrases, then its mini-dialogues. */
export function phaseCards(phase: Phase): Sense[] {
  return [...phase.senses, ...(phase.phrases ?? []), ...(phase.dialogues ?? [])]
}

// Each card's extra sentences (it shows a different one each time it comes back).
for (const phase of phases) {
  for (const s of phase.senses) {
    const extra = EXTRA_EXAMPLES[s.id]
    if (extra) s.examples = [...s.examples, ...extra]
  }
}

const senseById = new Map<string, Sense>()
const phaseBySense = new Map<string, Phase>()
for (const phase of phases) {
  for (const s of phaseCards(phase)) {
    senseById.set(s.id, s)
    phaseBySense.set(s.id, phase)
  }
}
// Shop packs: their words are studied and reviewed like any other, but they are not on the route.
const packBySense = new Map<string, Pack>()
for (const pack of packs) {
  for (const s of pack.senses) {
    senseById.set(s.id, s)
    packBySense.set(s.id, pack)
  }
}

export function getPackOfSense(id: string): Pack | undefined {
  return packBySense.get(id)
}

export function getSense(id: string): Sense | undefined {
  return senseById.get(id)
}

export function getPhaseOfSense(id: string): Phase | undefined {
  return phaseBySense.get(id)
}

export function allSenses(): Sense[] {
  return [...senseById.values()]
}

const sensesByLemma = new Map<string, Sense[]>()
for (const s of senseById.values()) {
  const key = s.lemma.toLowerCase()
  sensesByLemma.set(key, [...(sensesByLemma.get(key) ?? []), s])
}

/** Senses of the app's own content for a lemma (e.g. "charge" → its route senses). */
export function getSensesByLemma(lemma: string): Sense[] {
  return sensesByLemma.get(lemma.toLowerCase()) ?? []
}

/** Only the route's senses for a lemma (shop-pack words are left out until bought). */
export function getRouteSensesByLemma(lemma: string): Sense[] {
  return getSensesByLemma(lemma).filter((s) => phaseBySense.has(s.id))
}
