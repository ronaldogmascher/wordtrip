// Sizes of the free practice rounds (see RoundSize.tsx).

export const FREE_MIN = 10
/** The most a generated round offers, so a round never turns into an endless list. */
export const FREE_CAP = 50

/** Keeps a chosen size inside what is available now. */
export const clampSize = (value: number, max: number) => Math.max(Math.min(FREE_MIN, max), Math.min(value, max))
