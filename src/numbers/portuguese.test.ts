import { describe, expect, it } from 'vitest'
import { numberToPortuguese, portugueseFor } from './portuguese.ts'

describe('numbers in Portuguese', () => {
  it('says whole numbers the Brazilian way', () => {
    expect(numberToPortuguese(0)).toBe('zero')
    expect(numberToPortuguese(16)).toBe('dezesseis')
    expect(numberToPortuguese(21)).toBe('vinte e um')
    expect(numberToPortuguese(100)).toBe('cem')
    expect(numberToPortuguese(105)).toBe('cento e cinco')
    expect(numberToPortuguese(1000)).toBe('mil')
    expect(numberToPortuguese(1100)).toBe('mil e cem')
    expect(numberToPortuguese(1985)).toBe('mil novecentos e oitenta e cinco')
    expect(numberToPortuguese(2020)).toBe('dois mil e vinte')
    expect(numberToPortuguese(1_000_000)).toBe('um milhão')
    expect(numberToPortuguese(2_500_000)).toBe('dois milhões e quinhentos mil')
  })
  it('only translates cards that show a whole number', () => {
    expect(portugueseFor('1,000')).toBe('mil')
    expect(portugueseFor('1985')).toBe('mil novecentos e oitenta e cinco')
    expect(portugueseFor('7:00 a.m.')).toBeUndefined()
    expect(portugueseFor('3.05')).toBeUndefined()
  })
})
