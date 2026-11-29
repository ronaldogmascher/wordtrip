import { db, type Recording } from '../db/db.ts'

// Recording the learner's own pronunciation with the browser's microphone (MediaRecorder). The
// audio stays in this device's database; nothing is sent anywhere.

/** A recording stops by itself after this long, so a forgotten one does not fill the phone. */
export const MAX_RECORDING_MS = 8000

export function canRecord(): boolean {
  return typeof window !== 'undefined' && typeof window.MediaRecorder !== 'undefined' && !!navigator.mediaDevices?.getUserMedia
}

/** The first recording of a sense is kept for good; every new one replaces the latest. */
export function slotFor(existing: Pick<Recording, 'slot'>[]): Recording['slot'] {
  return existing.some((r) => r.slot === 'first') ? 'latest' : 'first'
}

export async function recordingsOf(senseId: string): Promise<Recording[]> {
  return db.recordings.where('senseId').equals(senseId).toArray()
}

export async function saveRecording(senseId: string, audio: Blob, now = new Date()): Promise<Recording> {
  const slot = slotFor(await recordingsOf(senseId))
  const recording: Recording = { id: `${senseId}#${slot}`, senseId, slot, audio, at: now }
  await db.recordings.put(recording)
  return recording
}

export async function deleteRecording(id: string) {
  await db.recordings.delete(id)
}

/** Starts recording; call the returned function to stop. Resolves the audio when it stops. */
export async function startRecording(onStop: (audio: Blob) => void): Promise<() => void> {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
  // iPhones record mp4; other browsers usually webm.
  const type = ['audio/webm', 'audio/mp4', 'audio/aac'].find((t) => MediaRecorder.isTypeSupported?.(t))
  const recorder = new MediaRecorder(stream, type ? { mimeType: type } : undefined)
  const chunks: Blob[] = []
  recorder.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data) }
  recorder.onstop = () => {
    stream.getTracks().forEach((t) => t.stop())
    onStop(new Blob(chunks, { type: recorder.mimeType || type || 'audio/webm' }))
  }
  recorder.start()
  const timer = window.setTimeout(() => recorder.state === 'recording' && recorder.stop(), MAX_RECORDING_MS)
  return () => {
    window.clearTimeout(timer)
    if (recorder.state === 'recording') recorder.stop()
  }
}
