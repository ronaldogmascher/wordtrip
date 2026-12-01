import { a1_01 } from './a1-01.ts'
import { a1_02 } from './a1-02.ts'
import { a1_03 } from './a1-03.ts'
import { a1_04 } from './a1-04.ts'
import type { ExtraExamples } from './helpers.ts'

/** Extra sentences by sense id, added after each card's own sentence. */
export const EXTRA_EXAMPLES: ExtraExamples = { ...a1_01, ...a1_02, ...a1_03, ...a1_04 }
