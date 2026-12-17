import { Profiler, useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { chargerSignalements } from '../store/signalementsSlice.js'
import {
  selectErreurAction,
  selectSignalements,
  selectStatutSignalements,
} from '../store/selectors.js'
import { mesurer } from '../utils/profil.js'
import EtatChargement from '../components/EtatChargement.jsx'
import FiltreStatut from '../components/FiltreStatut.jsx'
import SignalementCard from '../components/SignalementCard.jsx'

function Signalements() {
  const dispatch = useDispatch()
  const signalements = useSelector(selectSignalements)
  const statut = useSelector(selectStatutSignalements)
  const erreurAction = useSelector(selectErreurAction)
  const [statutChoisi, setStatutChoisi] = useState('Tous')
  const [recherche, setRecherche] = useState('')
  const [nombreVisible, setNombreVisible] = useState(50)

  useEffect(() => {
    dispatch(chargerSignalements())
  }, [dispatch])

  const filtres = useMemo(() => {
    const texte = recherche.toLowerCase()
    return signalements
      .filter((s) => statutChoisi === 'Tous' || s.statut === statutChoisi)
      .filter((s) => s.titre.toLowerCase().includes(texte))
  }, [signalements, statutChoisi, recherche])

  if (statut !== 'succes') {
    return <EtatChargement />
  }

  const affiches = filtres.slice(0, nombreVisible)

  return (
    <>
      {erreurAction && <p className="erreur" role="alert">{erreurAction}</p>}
      <div className="outils">
        <input
          type="text"
          placeholder="Rechercher un signalement…"
          aria-label="Rechercher un signalement"
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
        <button
          type="button"
          className="secondaire"
          onClick={() => dispatch(chargerSignalements({ forcer: true }))}
        >
          Actualiser
        </button>
      </div>
      <FiltreStatut statutChoisi={statutChoisi} onChoisir={setStatutChoisi} />
      <p className="resume" role="status">
        {affiches.length} signalement(s) affiché(s) sur {filtres.length}
      </p>
      <Profiler id="liste" onRender={mesurer}>
        <div className="liste">
          {affiches.map((s) => (
            <SignalementCard key={s.id} signalement={s} />
          ))}
        </div>
      </Profiler>
      {filtres.length > nombreVisible && (
        <p>
          <button type="button" onClick={() => setNombreVisible(nombreVisible + 50)}>
            Afficher 50 signalements de plus
          </button>
        </p>
      )}
    </>
  )
}

export default Signalements
