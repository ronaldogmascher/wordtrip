import type { Pack } from '../../types.ts'
import { clothesPack } from './clothes.ts'
import { datingPack } from './dating.ts'
import { familyPack } from './family.ts'
import { hobbiesPack } from './hobbies.ts'
import { musicPack } from './music.ts'
import { petsPack } from './pets.ts'
import { sportsPack } from './sports.ts'

/** Themed packs sold at the shop ("Parada no posto"), in shelf order. */
export const packs: Pack[] = [sportsPack, hobbiesPack, musicPack, petsPack, clothesPack, familyPack, datingPack]
