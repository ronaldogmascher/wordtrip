import { getSense } from '../content/index.ts'
import type { Recording } from '../db/db.ts'
import { buildZip } from './zip.ts'

// "Suas gravações" out of the app: one .zip with every recording, or the audio files themselves
// handed to the phone's share sheet (WhatsApp, Drive…), which does not accept .zip files.

const EXTENSIONS: Record<string, string> = { 'audio/webm': 'webm', 'audio/ogg': 'ogg', 'audio/mp4': 'm4a', 'audio/mpeg': 'mp3', 'audio/wav': 'wav' }

export const audioExtension = (type: string) => EXTENSIONS[type.split(';')[0].trim()] ?? 'webm'

const day = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

/** A readable file name: `serve-primeira-2026-12-02.webm`. */
export function recordingFileName(r: Recording, lemma = getSense(r.senseId)?.lemma ?? r.senseId): string {
  const safe = lemma.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase() || 'gravacao'
  return `${safe}-${r.slot === 'first' ? 'primeira' : 'recente'}-${day(r.at)}.${audioExtension(r.audio.type)}`
}

export const zipFileName = (now: Date) => `wordtrip-gravacoes-${day(now)}.zip`

/** Every recording in one .zip, oldest first. */
export async function recordingsZip(recordings: Recording[]): Promise<Blob> {
  const sorted = [...recordings].sort((a, b) => +a.at - +b.at)
  const entries = await Promise.all(sorted.map(async (r) => ({ name: recordingFileName(r), data: new Uint8Array(await r.audio.arrayBuffer()), date: r.at })))
  const zip = buildZip(entries)
  return new Blob([zip.buffer as ArrayBuffer], { type: 'application/zip' })
}

/** The recordings as audio files, ready for the share sheet. */
export const recordingFiles = (recordings: Recording[]) =>
  [...recordings].sort((a, b) => +a.at - +b.at).map((r) => new File([r.audio], recordingFileName(r), { type: r.audio.type || 'audio/webm' }))
