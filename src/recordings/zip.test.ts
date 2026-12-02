import { describe, expect, it } from 'vitest'
import { buildZip, crc32 } from './zip.ts'
import { audioExtension, recordingFileName } from './export.ts'
import type { Recording } from '../db/db.ts'

describe('zip', () => {
  it('computes the standard CRC-32', () => {
    expect(crc32(new TextEncoder().encode('123456789'))).toBe(0xcbf43926)
  })

  it('writes a zip with local headers, central directory and end record', () => {
    const data = new TextEncoder().encode('hello')
    const zip = buildZip([{ name: 'a.txt', data, date: new Date(2026, 11, 2) }, { name: 'b.txt', data }])
    const view = new DataView(zip.buffer)
    expect(view.getUint32(0, true)).toBe(0x04034b50)
    const end = zip.length - 22
    expect(view.getUint32(end, true)).toBe(0x06054b50)
    expect(view.getUint16(end + 10, true)).toBe(2)
    const centralStart = view.getUint32(end + 16, true)
    expect(view.getUint32(centralStart, true)).toBe(0x02014b50)
    expect(zip.length).toBe(2 * (30 + 5 + 5) + 2 * (46 + 5) + 22)
  })
})

describe('recording names', () => {
  it('names files by word, slot and day', () => {
    const r = { id: 'x', senseId: 'x', slot: 'first', audio: new Blob([], { type: 'audio/webm;codecs=opus' }), at: new Date(2026, 11, 2) } as Recording
    expect(recordingFileName(r, 'Good morning!')).toBe('good-morning-primeira-2026-12-02.webm')
    expect(audioExtension('audio/mp4')).toBe('m4a')
  })
})
