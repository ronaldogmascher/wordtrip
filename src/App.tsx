import { useLiveQuery } from 'dexie-react-hooks'
import { migrateKm } from './game/kmMigration.ts'
import { useEffect } from 'react'
import { useLongText } from './longText.ts'
import { setSecondRate, setVoiceGenders } from './study/speech.ts'
import { NavLink, Route, Routes } from 'react-router-dom'
import { db, getSettings } from './db/db.ts'
import ScrollToTop from './components/ScrollToTop.tsx'
import Boss from './screens/Boss.tsx'
import JourneyMap from './screens/Map.tsx'
import Manual from './screens/Manual.tsx'
import Tips from './screens/Tips.tsx'
import School from './screens/School.tsx'
import Placement from './screens/Placement.tsx'
import Revisit from './screens/Revisit.tsx'
import Onboarding from './screens/Onboarding.tsx'
import CardView from './screens/CardView.tsx'
import Favorites from './screens/Favorites.tsx'
import Reviews from './screens/Reviews.tsx'
import Dictionary from './screens/Dictionary.tsx'
import DetourNew from './screens/DetourNew.tsx'
import DetourView from './screens/DetourView.tsx'
import ExplorerForm from './screens/ExplorerForm.tsx'
import Home from './screens/Home.tsx'
import Ipa from './screens/Ipa.tsx'
import GrammarFree from './screens/GrammarFree.tsx'
import Grammar from './screens/Grammar.tsx'
import Directions from './screens/Directions.tsx'
import Workshop from './screens/Workshop.tsx'
import Rival from './screens/Rival.tsx'
import Hotel from './screens/Hotel.tsx'
import { mayLeave } from './game/examGuard.ts'
import { forgiveHungTests } from './game/attempts.ts'
import Radio from './screens/Radio.tsx'
import Dictation from './screens/Dictation.tsx'
import Journal from './screens/Journal.tsx'
import Numbers from './screens/Numbers.tsx'
import Dashboard from './screens/Dashboard.tsx'
import Garage from './screens/Garage.tsx'
import FeatureGate from './components/FeatureGate.tsx'
import Settings from './screens/Settings.tsx'
import Study from './screens/Study.tsx'
import Shop from './screens/Shop.tsx'
import Caravan from './screens/Caravan.tsx'
import DuelScreen from './screens/Duel.tsx'
import { rememberPendingDuel } from './duel/pending.ts'
import PackScreen from './screens/PackScreen.tsx'
import { applySpareTires } from './shop/store.ts'
import { autoSync } from './sync/sync.ts'
import { resetOldNumbersTrail } from './numbers/store.ts'

const tabs = [
  { to: '/', label: 'Início', icon: '🏠' },
  { to: '/mapa', label: 'Mapa', icon: '🗺️' },
  { to: '/diario', label: 'Diário', icon: '📓' },
  { to: '/dicionario', label: 'Dicionário', icon: '📖' },
  { to: '/painel', label: 'Dashboard', icon: '📊' },
  { to: '/ajustes', label: 'Ajustes', icon: '⚙️' },
]

export default function App() {
  useLongText()
  useEffect(() => { void getSettings().then((s) => { setVoiceGenders(s.voices); setSecondRate(s.secondRate) }) }, [])
  // Wrapped in an object so "still loading" (undefined) differs from "no profile yet".
  const loaded = useLiveQuery(async () => ({ profile: await db.profile.get('me') }))
  // A day missed since the last study? A spare tire ("estepe"), if there is one, covers it.
  useEffect(() => { void migrateKm().then(() => resetOldNumbersTrail()).then(() => forgiveHungTests()).then(() => applySpareTires()).then(autoSync) }, [])
  // Google Drive sync, when connected: also when the app goes to the background.
  useEffect(() => {
    const onHide = () => { if (document.visibilityState === 'hidden') void autoSync() }
    document.addEventListener('visibilitychange', onHide)
    return () => document.removeEventListener('visibilitychange', onHide)
  }, [])
  // Ask the browser to keep the progress even when the phone runs low on space.
  useEffect(() => { void navigator.storage?.persist?.().catch(() => false) }, [])
  if (!loaded) return null
  if (!loaded.profile) {
    // A friend's duel link opened before the first trip: keep it for after the onboarding.
    rememberPendingDuel(window.location.hash)
    return (
      <div className="app">
        <main className="content"><Onboarding /></main>
      </div>
    )
  }

  return (
    <div className="app">
      <ScrollToTop />
      <main className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/estudar" element={<Study />} />
          <Route path="/mapa" element={<JourneyMap />} />
          <Route path="/chefao/:phaseId" element={<Boss />} />
          <Route path="/revisitar/:phaseId" element={<Revisit />} />
          <Route path="/diario" element={<Journal />} />
          <Route path="/diario/completar/:id" element={<ExplorerForm />} />
          <Route path="/diario/desvio/novo" element={<DetourNew />} />
          <Route path="/diario/desvio/:id" element={<DetourView />} />
          <Route path="/painel" element={<Dashboard />} />
          <Route path="/garagem" element={<Garage />} />
          <Route path="/loja" element={<FeatureGate id="shop"><Shop /></FeatureGate>} />
          <Route path="/caravana" element={<FeatureGate id="caravan"><Caravan /></FeatureGate>} />
          <Route path="/duelo" element={<DuelScreen />} />
          <Route path="/duelo/novo" element={<DuelScreen />} />
          <Route path="/loja/:slug" element={<FeatureGate id="shop"><PackScreen /></FeatureGate>} />
          <Route path="/dicionario" element={<Dictionary />} />
          <Route path="/dicionario/:word" element={<Dictionary />} />
          <Route path="/numeros" element={<Numbers />} />
          <Route path="/ipa" element={<Ipa />} />
          <Route path="/gramatica" element={<FeatureGate id="grammar"><Grammar /></FeatureGate>} />
          <Route path="/gramatica/livre" element={<FeatureGate id="grammar"><GrammarFree /></FeatureGate>} />
          <Route path="/direcoes" element={<FeatureGate id="directions"><Directions /></FeatureGate>} />
          <Route path="/oficina" element={<FeatureGate id="workshop"><Workshop /></FeatureGate>} />
          <Route path="/oficina/rival" element={<FeatureGate id="workshop"><Rival /></FeatureGate>} />
          <Route path="/ditado" element={<Dictation />} />
          <Route path="/favoritos" element={<Favorites />} />
          <Route path="/revisoes" element={<FeatureGate id="reviews"><Reviews /></FeatureGate>} />
          <Route path="/card/:id" element={<CardView />} />
          <Route path="/hotel" element={<FeatureGate id="hotel"><Hotel /></FeatureGate>} />
          <Route path="/radio" element={<FeatureGate id="radio"><Radio /></FeatureGate>} />
          <Route path="/ajustes" element={<Settings />} />
          <Route path="/manual" element={<Manual />} />
          <Route path="/dicas" element={<Tips />} />
          <Route path="/autoescola" element={<School />} />
          <Route path="/nivelamento" element={<Placement />} />
        </Routes>
      </main>
      <nav className="tabbar" aria-label="Navegação principal">
        {tabs.map((t) => (
          <NavLink key={t.to} to={t.to} end={t.to === '/'} className="tab" onClick={(e) => { if (!mayLeave()) e.preventDefault() }}>
            <span aria-hidden="true">{t.icon}</span>
            <span>{t.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
