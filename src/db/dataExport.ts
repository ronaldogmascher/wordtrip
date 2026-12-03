import type { Sense } from '../content/types.ts'
import { lightOf } from '../study/scheduler.ts'
import type { StudyCard } from './db.ts'

// "Exportar dados": the database as files other tools can open. A CSV with one row per word
// (opens in Excel or Google Sheets) and a .sql file with every table (SQLite / DB Browser for
// SQLite), so the learner can explore their own study history with SQL.

type Cell = string | number | boolean | null
type FlatRow = Record<string, Cell>

const LIGHT_PT = { discovering: 'Descobrindo', learning: 'Aprendendo', learned: 'Aprendido' } as const

/** Nested objects become `parent_child` columns, dates ISO text and arrays JSON text. */
export function flattenRow(value: unknown, prefix = '', out: FlatRow = {}): FlatRow {
  if (value instanceof Date) out[prefix] = value.toISOString()
  else if (Array.isArray(value)) out[prefix] = JSON.stringify(value)
  else if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) flattenRow(child, prefix ? `${prefix}_${key}` : key, out)
  } else if (value === undefined) out[prefix] = null
  else out[prefix] = value as Cell
  return out
}

const quoteId = (name: string) => `"${name.replace(/"/g, '""')}"`

const sqlValue = (cell: Cell) => {
  if (cell === null) return 'NULL'
  if (typeof cell === 'boolean') return cell ? '1' : '0'
  if (typeof cell === 'number') return Number.isFinite(cell) ? String(cell) : 'NULL'
  return `'${cell.replace(/'/g, "''")}'`
}

function columnType(rows: FlatRow[], column: string): 'INTEGER' | 'REAL' | 'TEXT' {
  const cells = rows.map((r) => r[column]).filter((c) => c !== null && c !== undefined)
  if (cells.length && cells.every((c) => typeof c === 'boolean' || (typeof c === 'number' && Number.isInteger(c)))) return 'INTEGER'
  if (cells.length && cells.every((c) => typeof c === 'number' || typeof c === 'boolean')) return 'REAL'
  return 'TEXT'
}

/** CREATE TABLE plus one INSERT per row (an empty table still gets its CREATE when columns are known). */
export function sqlTable(name: string, records: unknown[]): string {
  const rows = records.map((r) => flattenRow(r))
  const columns = [...new Set(rows.flatMap((r) => Object.keys(r)))]
  if (!columns.length) return `-- ${name}: vazio\n`
  const lines = [
    `DROP TABLE IF EXISTS ${quoteId(name)};`,
    `CREATE TABLE ${quoteId(name)} (\n${columns.map((c) => `  ${quoteId(c)} ${columnType(rows, c)}`).join(',\n')}\n);`,
  ]
  for (const row of rows) {
    lines.push(`INSERT INTO ${quoteId(name)} (${columns.map(quoteId).join(', ')}) VALUES (${columns.map((c) => sqlValue(row[c] ?? null)).join(', ')});`)
  }
  return lines.join('\n') + '\n'
}

/** The word list behind the learner's cards: lets SQL join reviews and cards to real words. */
export function wordRows(cards: StudyCard[], getSense: (id: string) => Sense | undefined) {
  return cards.map((card) => {
    const sense = getSense(card.senseId)
    return {
      senseId: card.senseId,
      lemma: sense?.lemma ?? card.senseId,
      pos: sense?.pos ?? null,
      cefr: sense?.cefr ?? null,
      translationPt: sense?.translationPt ?? null,
      definition: sense?.definition ?? null,
      light: ((light) => (light ? LIGHT_PT[light] : 'Nunca vista'))(lightOf(card.fsrs)),
      reps: card.fsrs.reps,
      lapses: card.fsrs.lapses,
      intervalDays: card.fsrs.scheduled_days,
      due: card.fsrs.due,
      lastReview: card.fsrs.last_review ?? null,
      source: card.source,
      createdAt: card.createdAt,
    }
  })
}

/** A whole SQLite script: every table of the app plus a `words` table with the word details. */
export function buildSqlExport(tables: Record<string, unknown[]>, words: unknown[], now: Date): string {
  const header = [
    '-- WordTrip: seus dados para praticar SQL',
    `-- Exportado em ${now.toISOString()}`,
    '-- Abra no DB Browser for SQLite (ou rode: sqlite3 wordtrip.db < este-arquivo.sql).',
    '-- Dica: a tabela words tem a palavra de cada senseId, para usar em JOIN com cards e reviews.',
    '',
    'BEGIN TRANSACTION;',
  ].join('\n')
  const body = [...Object.entries(tables).map(([name, rows]) => sqlTable(name, rows)), sqlTable('words', words)].join('\n')
  return `${header}\n\n${body}\nCOMMIT;\n`
}

const csvCell = (cell: Cell) => {
  if (cell === null) return ''
  const text = String(cell)
  return /[",;\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text
}

/** CSV with a header row. Excel in Portuguese expects ";", so that is the separator. */
export function toCsv(records: unknown[]): string {
  const rows = records.map((r) => flattenRow(r))
  const columns = [...new Set(rows.flatMap((r) => Object.keys(r)))]
  const lines = [columns.join(';'), ...rows.map((r) => columns.map((c) => csvCell(r[c] ?? null)).join(';'))]
  // The BOM makes Excel read the accents correctly.
  return '﻿' + lines.join('\r\n') + '\r\n'
}

const stamp = (now: Date) => `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
export const csvFileName = (now: Date) => `wordtrip-palavras-${stamp(now)}.csv`
export const sqlFileName = (now: Date) => `wordtrip-dados-${stamp(now)}.sql`
