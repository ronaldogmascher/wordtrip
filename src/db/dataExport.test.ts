import { describe, expect, it } from 'vitest'
import { buildSqlExport, flattenRow, sqlTable, toCsv } from './dataExport.ts'

describe('data export', () => {
  it('flattens nested objects, dates and arrays', () => {
    const at = new Date('2026-11-28T10:00:00Z')
    expect(flattenRow({ id: 1, fsrs: { due: at, reps: 2 }, tags: ['a'], gone: undefined })).toEqual({
      id: 1,
      fsrs_due: '2026-11-28T10:00:00.000Z',
      fsrs_reps: 2,
      tags: '["a"]',
      gone: null,
    })
  })

  it('writes a SQL table with types and escaped text', () => {
    const sql = sqlTable('reviews', [{ id: 1, word: "it's", correct: true, score: 7.5 }, { id: 2, word: 'go', correct: false }])
    expect(sql).toContain('"id" INTEGER')
    expect(sql).toContain('"correct" INTEGER')
    expect(sql).toContain('"score" REAL')
    expect(sql).toContain('"word" TEXT')
    expect(sql).toContain("VALUES (1, 'it''s', 1, 7.5);")
    expect(sql).toContain("VALUES (2, 'go', 0, NULL);")
  })

  it('wraps everything in one transaction, with the words table', () => {
    const sql = buildSqlExport({ cards: [{ id: 'x' }], empty: [] }, [{ senseId: 'x', lemma: 'go' }], new Date())
    expect(sql).toMatch(/BEGIN TRANSACTION;[\s\S]*"cards"[\s\S]*-- empty: vazio[\s\S]*"words"[\s\S]*COMMIT;\n$/)
  })

  it('writes CSV with ; and quotes when needed', () => {
    const csv = toCsv([{ lemma: 'go', pt: 'ir; andar' }, { lemma: 'say "hi"', pt: 'dizer' }])
    expect(csv).toBe('﻿lemma;pt\r\ngo;"ir; andar"\r\n"say ""hi""";dizer\r\n')
  })
})
