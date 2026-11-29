import { describe, expect, it } from 'vitest'
import { decideSync, fingerprint, type SyncFacts } from './plan.ts'

const base: SyncFacts = { remoteTime: 't1', lastRemoteTime: 't1', localHash: 'a', lastHash: 'a', localEmpty: false }

describe('sync plan', () => {
  it('does nothing when nothing changed', () => {
    expect(decideSync(base)).toBe('none')
  })

  it('uploads local changes and downloads remote ones', () => {
    expect(decideSync({ ...base, localHash: 'b' })).toBe('upload')
    expect(decideSync({ ...base, remoteTime: 't2' })).toBe('download')
  })

  it('asks when both changed', () => {
    expect(decideSync({ ...base, localHash: 'b', remoteTime: 't2' })).toBe('conflict')
  })

  it('creates the Drive file on the first upload', () => {
    expect(decideSync({ ...base, remoteTime: null, lastRemoteTime: null, lastHash: null })).toBe('upload')
    expect(decideSync({ ...base, remoteTime: null, lastRemoteTime: null, lastHash: null, localEmpty: true })).toBe('none')
  })

  it('on a new device, takes the trip from Drive or asks when there is local progress', () => {
    expect(decideSync({ ...base, lastRemoteTime: null, lastHash: null, localEmpty: true })).toBe('download')
    expect(decideSync({ ...base, lastRemoteTime: null, lastHash: null })).toBe('conflict')
  })

  it('fingerprints text', () => {
    expect(fingerprint('abc')).toBe(fingerprint('abc'))
    expect(fingerprint('abc')).not.toBe(fingerprint('abd'))
    expect(fingerprint('')).toBe('811c9dc5')
  })
})
