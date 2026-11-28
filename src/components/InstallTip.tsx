import { useState } from 'react'

// Suggests installing the app on the home screen. Installed, the phone keeps the progress safer
// (on iPhone, Safari may erase a website's data after 7 days without a visit, but not an installed app's).

const KEY = 'wordtrip:install-tip-hidden'

function installed(): boolean {
  const iosStandalone = (navigator as Navigator & { standalone?: boolean }).standalone === true
  return iosStandalone || window.matchMedia?.('(display-mode: standalone)').matches === true
}

function hiddenBefore(): boolean {
  try {
    return localStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

export default function InstallTip() {
  const [hidden, setHidden] = useState(() => installed() || hiddenBefore())
  if (hidden) return null
  const iphone = /iPhone|iPad|iPod/.test(navigator.userAgent)
  const hide = () => {
    try {
      localStorage.setItem(KEY, '1')
    } catch {
      // Storage blocked: the tip hides only for now.
    }
    setHidden(true)
  }
  return (
    <div className="card install-tip">
      <h2>📲 Instale o WordTrip na tela inicial</h2>
      <p>Assim ele abre como um app, funciona sem internet e o celular protege melhor o seu progresso.</p>
      <p className="muted">{iphone
        ? 'No Safari, toque em Compartilhar (o quadrado com a seta) e depois em "Adicionar à Tela de Início".'
        : 'No Chrome, toque no menu ⋮ e depois em "Instalar app" ou "Adicionar à tela inicial".'}</p>
      <button onClick={hide}>Já instalei / agora não</button>
    </div>
  )
}
