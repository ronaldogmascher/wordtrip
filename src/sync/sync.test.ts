import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { db, DEFAULT_SETTINGS } from '../db/db.ts'

// A fake Drive in memory.
const drive = vi.hoisted(() => ({ file: null as { id: string; modifiedTime: string; text: string } | null, version: 0 }))
vi.mock('./drive.ts', () => ({
  syncAvailable: () => true,
  savedToken: () => 'token',
  signIn: async () => 'token',
  forgetToken: () => {},
  findRemote: async () => (drive.file ? { id: drive.file.id, modifiedTime: drive.file.modifiedTime } : null),
  downloadRemote: async () => drive.file!.text,
  uploadRemote: async (_t: string, text: string) => {
    drive.file = { id: 'f1', modifiedTime: `t${++drive.version}`, text }
    return { id: 'f1', modifiedTime: drive.file.modifiedTime }
  },
}))

// A localStorage for Node.
const store = new Map<string, string>()
vi.stubGlobal('localStorage', {
  getItem: (k: string) => store.get(k) ?? null,
  setItem: (k: string, v: string) => { store.set(k, v) },
  removeItem: (k: string) => { store.delete(k) },
  clear: () => store.clear(),
})

const { disconnect, getSyncState, syncNow } = await import('./sync.ts')

const studyDay = (date: string) => db.days.put({ date, activeSeconds: 60, cardsReviewed: 3, newCards: 1, xp: 10 })

describe('sync flow', () => {
  beforeEach(async () => {
    localStorage.clear()
    disconnect()
    drive.file = null
    await Promise.all(db.tables.map((t) => t.clear()))
    await db.settings.put(DEFAULT_SETTINGS)
  })

  it('sends the trip, then stays up to date until something changes', async () => {
    await studyDay('2026-11-28')
    expect(await syncNow({ interactive: true })).toBe('sent')
    expect(getSyncState().connected).toBe(true)
    expect(await syncNow()).toBe('up-to-date')
    await studyDay('2026-11-29')
    expect(await syncNow()).toBe('sent')
  })

  it('a new device takes the trip from Drive', async () => {
    await studyDay('2026-11-28')
    await syncNow({ interactive: true })
    // Another phone: empty database, never synced.
    localStorage.clear()
    disconnect()
    await db.days.clear()
    expect(await syncNow({ interactive: true })).toBe('received')
    expect(await db.days.count()).toBe(1)
    expect(await syncNow()).toBe('up-to-date')
  })

  it('asks when both sides changed, and keeps the chosen one', async () => {
    await studyDay('2026-11-28')
    await syncNow({ interactive: true })
    drive.file = { ...drive.file!, modifiedTime: 'other-phone' }
    await studyDay('2026-11-29')
    expect(await syncNow()).toBe('conflict')
    expect(getSyncState().conflict).toBe(true)
    expect(await syncNow({ keep: 'drive' })).toBe('received')
    expect(await db.days.count()).toBe(1)
    expect(getSyncState().conflict).toBe(false)
  })
})
