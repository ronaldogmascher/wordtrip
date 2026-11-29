// The Google side of the sync: sign-in with Google Identity Services and the Drive REST API.
// The trip is one JSON file in the app's hidden folder (appDataFolder): only WordTrip sees it,
// and the app never sees the learner's other files.

/** OAuth client id from the Google Cloud project (public by design, not a secret). */
export const GOOGLE_CLIENT_ID: string = '562298356498-jtsob1b0nambfpebuunphmbbn3nh2lp1.apps.googleusercontent.com'

export const syncAvailable = () => GOOGLE_CLIENT_ID !== ''

const SCOPE = 'https://www.googleapis.com/auth/drive.appdata'
const FILE_NAME = 'wordtrip-viagem.json'
const TOKEN_KEY = 'wordtrip:drive-token'

interface TokenResponse { access_token?: string; expires_in?: number; error?: string }
interface TokenClient { requestAccessToken: (options?: { prompt?: string }) => void }
interface GoogleOAuth { initTokenClient: (config: { client_id: string; scope: string; callback: (r: TokenResponse) => void; error_callback?: (e: { type: string }) => void }) => TokenClient }
declare global { interface Window { google?: { accounts: { oauth2: GoogleOAuth } } } }

let scriptLoading: Promise<void> | null = null

function loadGoogleScript(): Promise<void> {
  if (window.google?.accounts) return Promise.resolve()
  scriptLoading ??= new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = 'https://accounts.google.com/gsi/client'
    script.async = true
    script.onload = () => resolve()
    script.onerror = () => { scriptLoading = null; reject(new Error('Sem conexão com o Google. Confira a internet e tente de novo.')) }
    document.head.appendChild(script)
  })
  return scriptLoading
}

/** The access token saved on this device, while it has not expired (Google gives one hour). */
export function savedToken(): string | null {
  try {
    const saved = JSON.parse(localStorage.getItem(TOKEN_KEY) ?? 'null') as { token: string; expiresAt: number } | null
    return saved && saved.expiresAt > Date.now() + 60_000 ? saved.token : null
  } catch {
    return null
  }
}

export function forgetToken() {
  try { localStorage.removeItem(TOKEN_KEY) } catch { /* private mode */ }
}

/**
 * Asks Google for an access token. It opens Google's window, so call it from a tap; after the
 * first consent the window closes by itself.
 */
export async function signIn(firstTime = false): Promise<string> {
  await loadGoogleScript()
  const oauth = window.google?.accounts.oauth2
  if (!oauth) throw new Error('Não deu para abrir o login do Google.')
  return new Promise((resolve, reject) => {
    const client = oauth.initTokenClient({
      client_id: GOOGLE_CLIENT_ID,
      scope: SCOPE,
      callback: (r) => {
        if (!r.access_token) return reject(new Error('O Google não liberou o acesso ao Drive.'))
        try { localStorage.setItem(TOKEN_KEY, JSON.stringify({ token: r.access_token, expiresAt: Date.now() + (r.expires_in ?? 3600) * 1000 })) } catch { /* private mode */ }
        resolve(r.access_token)
      },
      error_callback: (e) => reject(new Error(e.type === 'popup_closed' ? 'A janela do Google foi fechada antes de terminar.' : 'O navegador bloqueou a janela do Google. Tente de novo.')),
    })
    client.requestAccessToken({ prompt: firstTime ? 'consent' : '' })
  })
}

export interface RemoteFile { id: string; modifiedTime: string }

async function call(token: string, url: string, init: RequestInit = {}): Promise<Response> {
  const response = await fetch(url, { ...init, headers: { ...init.headers, Authorization: `Bearer ${token}` } })
  if (response.status === 401) {
    forgetToken()
    throw new Error('O login do Google expirou. Toque em sincronizar de novo.')
  }
  if (!response.ok) throw new Error(`O Google Drive respondeu com erro (${response.status}). Tente mais tarde.`)
  return response
}

export async function findRemote(token: string): Promise<RemoteFile | null> {
  const q = encodeURIComponent(`name='${FILE_NAME}'`)
  const response = await call(token, `https://www.googleapis.com/drive/v3/files?spaces=appDataFolder&q=${q}&fields=files(id,modifiedTime)&orderBy=modifiedTime desc`)
  const { files } = (await response.json()) as { files: RemoteFile[] }
  return files[0] ?? null
}

export async function downloadRemote(token: string, file: RemoteFile): Promise<string> {
  return (await call(token, `https://www.googleapis.com/drive/v3/files/${file.id}?alt=media`)).text()
}

export async function uploadRemote(token: string, text: string, existing: RemoteFile | null): Promise<RemoteFile> {
  if (existing) {
    const response = await call(token, `https://www.googleapis.com/upload/drive/v3/files/${existing.id}?uploadType=media&fields=id,modifiedTime`, {
      method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: text,
    })
    return response.json()
  }
  const boundary = 'wordtrip' + Math.random().toString(36).slice(2)
  const body = [
    `--${boundary}`, 'Content-Type: application/json; charset=UTF-8', '', JSON.stringify({ name: FILE_NAME, parents: ['appDataFolder'] }),
    `--${boundary}`, 'Content-Type: application/json', '', text, `--${boundary}--`, '',
  ].join('\r\n')
  const response = await call(token, 'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,modifiedTime', {
    method: 'POST', headers: { 'Content-Type': `multipart/related; boundary=${boundary}` }, body,
  })
  return response.json()
}
