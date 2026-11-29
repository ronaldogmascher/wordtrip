// Sync with the learner's own Google Drive: what to do, decided from what changed since the last
// sync on this device. Pure functions here; the Drive calls are in drive.ts and the flow in sync.ts.

export type SyncAction = 'none' | 'upload' | 'download' | 'conflict'

export interface SyncFacts {
  /** modifiedTime of the file in Drive, or null when there is none yet. */
  remoteTime: string | null
  /** modifiedTime seen at the last sync on this device. */
  lastRemoteTime: string | null
  /** Fingerprint of the data now. */
  localHash: string
  /** Fingerprint at the last sync on this device. */
  lastHash: string | null
  /** No cards and no study days yet (a fresh install). */
  localEmpty: boolean
}

export function decideSync(f: SyncFacts): SyncAction {
  if (!f.remoteTime) return f.localEmpty ? 'none' : 'upload'
  // First sync on this device: a fresh install takes the trip from Drive; otherwise ask.
  if (f.lastRemoteTime === null) return f.localEmpty ? 'download' : 'conflict'
  const remoteChanged = f.remoteTime !== f.lastRemoteTime
  const localChanged = f.localHash !== f.lastHash
  if (remoteChanged && localChanged) return 'conflict'
  if (remoteChanged) return 'download'
  if (localChanged) return 'upload'
  return 'none'
}

/** FNV-1a 32-bit: a cheap fingerprint to tell whether the data changed. */
export function fingerprint(text: string): string {
  let hash = 0x811c9dc5
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193)
  }
  return (hash >>> 0).toString(16).padStart(8, '0')
}
