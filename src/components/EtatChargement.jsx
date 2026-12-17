import { useDispatch, useSelector } from 'react-redux'
import { chargerSignalements } from '../store/signalementsSlice.js'
import { selectErreurSignalements, selectStatutSignalements } from '../store/selectors.js'

function EtatChargement() {
  const statut = useSelector(selectStatutSignalements)
  const erreur = useSelector(selectErreurSignalements)
  const dispatch = useDispatch()

  if (statut === 'erreur') {
    return (
      <div className="erreur" role="alert">
        <p>Impossible de charger les signalements : {erreur}</p>
        <button type="button" onClick={() => dispatch(chargerSignalements())}>
          Réessayer
        </button>
      </div>
    )
  }
  return <p className="chargement" role="status">Chargement des signalements…</p>
}

export default EtatChargement
