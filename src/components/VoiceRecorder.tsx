import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect, useMemo, useRef, useState } from 'react'
import { db, type Accent, type Recording } from '../db/db.ts'
import { canSpeak, speak } from '../study/speech.ts'
import { canRecord, deleteRecording, MAX_RECORDING_MS, saveRecording, startRecording } from '../voice/recorder.ts'

// "Treinar a pronúncia": hear the model, record yourself and compare. The first recording of each
// word is kept, so months later the learner can hear how much they improved.

const fmtDate = (d: Date) => d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' })

export default function VoiceRecorder({ senseId, text, accent }: { senseId: string; text: string; accent: Accent }) {
  const recordings = useLiveQuery(() => db.recordings.where('senseId').equals(senseId).toArray(), [senseId])
  const [stop, setStop] = useState<(() => void) | null>(null)
  const [error, setError] = useState<string | null>(null)

  if (!canRecord()) return <p className="muted">🎙️ Este navegador não permite gravar a voz.</p>

  const record = async () => {
    setError(null)
    try {
      const stopFn = await startRecording(async (audio) => {
        setStop(null)
        if (audio.size) await saveRecording(senseId, audio)
      })
      setStop(() => stopFn)
    } catch {
      setError('Não consegui usar o microfone. Confira se o navegador tem permissão para gravar.')
    }
  }

  const first = recordings?.find((r) => r.slot === 'first')
  const latest = recordings?.find((r) => r.slot === 'latest')
  return (
    <div className="voice">
      <div className="audio-row">
        {canSpeak() && <button onClick={() => speak(text, accent)}>🔊 Modelo</button>}
        {stop ? (
          <button className="recording" onClick={() => stop()}>⏹️ Parar</button>
        ) : (
          <button onClick={() => void record()}>🎙️ Gravar</button>
        )}
      </div>
      {stop && <p className="muted">Gravando… fale “{text}”. Para sozinho em {MAX_RECORDING_MS / 1000} segundos.</p>}
      {error && <p className="muted">{error}</p>}
      {first && <Clip label="Primeira" recording={first} />}
      {latest && <Clip label="Mais recente" recording={latest} />}
      {first && !latest && !stop && <p className="muted">Grave de novo daqui a alguns dias para comparar com a primeira.</p>}
    </div>
  )
}

function Clip({ label, recording }: { label: string; recording: Recording }) {
  const url = useMemo(() => URL.createObjectURL(recording.audio), [recording.audio])
  const audio = useRef<HTMLAudioElement | null>(null)
  useEffect(() => () => URL.revokeObjectURL(url), [url])
  return (
    <div className="voice-clip">
      <span><strong>{label}</strong> <span className="muted">· {fmtDate(recording.at)}</span></span>
      <audio ref={audio} src={url} preload="metadata" />
      <button className="icon" onClick={() => void audio.current?.play()} aria-label={`Ouvir a gravação ${label.toLowerCase()}`}>▶️</button>
      <button className="icon" onClick={() => void deleteRecording(recording.id)} aria-label={`Apagar a gravação ${label.toLowerCase()}`}>🗑️</button>
    </div>
  )
}
