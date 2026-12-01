import { useState, type ReactNode } from 'react'

// The start button of every test. The first tap shows the warning (book a quiet moment: once it
// starts, leaving counts as a lost try); the test only starts after the traveler confirms.

export default function ExamGate({ label, minutes, onStart, children }: {
  label: string
  minutes: number
  onStart: () => void | Promise<void>
  /** Extra warnings for this test, shown with the main one. */
  children?: ReactNode
}) {
  const [asking, setAsking] = useState(false)
  const [starting, setStarting] = useState(false)
  if (!asking) return <button className="button primary" onClick={() => setAsking(true)}>{label}</button>
  return (
    <div className="exam-gate" role="alert">
      <p>⏱️ <strong>Reserve uns {minutes} minutos</strong> num lugar tranquilo, sem pressa e sem interrupções.</p>
      <p>🚪 Depois de começar, <strong>sair da tela da prova (pela barra de baixo, recarregando ou fechando o app) conta como uma tentativa perdida</strong>, valendo as mesmas regras de espera de uma derrota. Dar uma olhada rápida em outro app e voltar não cancela.</p>
      {children}
      <div className="row">
        <button className="button primary" disabled={starting} onClick={async () => { setStarting(true); await onStart() }}>Estou pronto, começar</button>
        <button className="button" onClick={() => setAsking(false)}>Ainda não</button>
      </div>
    </div>
  )
}
