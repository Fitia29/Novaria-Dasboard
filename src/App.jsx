import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router'
import Layout from './components/Layout.jsx'
import RouteProtegee from './components/RouteProtegee.jsx'
import Connexion from './pages/Connexion.jsx'
import TableauDeBord from './pages/TableauDeBord.jsx'
import Signalements from './pages/Signalements.jsx'
import NonTrouvee from './pages/NonTrouvee.jsx'

const SignalementDetail = lazy(() => import('./pages/SignalementDetail.jsx'))
const NouveauSignalement = lazy(() => import('./pages/NouveauSignalement.jsx'))
const Statistiques = lazy(() => import('./pages/Statistiques.jsx'))

function App() {
  return (
    <Suspense fallback={<p className="chargement" role="status">Chargement de la page…</p>}>
      <Routes>
        <Route path="/connexion" element={<Connexion />} />
        <Route element={<RouteProtegee />}>
          <Route element={<Layout />}>
            <Route index element={<TableauDeBord />} />
            <Route path="signalements" element={<Signalements />} />
            <Route path="signalements/nouveau" element={<NouveauSignalement />} />
            <Route path="statistiques" element={<Statistiques />} />
            <Route path="signalements/:id" element={<SignalementDetail />} />
          </Route>
        </Route>
        <Route path="*" element={<NonTrouvee />} />
      </Routes>
    </Suspense>
  )
}

export default App
