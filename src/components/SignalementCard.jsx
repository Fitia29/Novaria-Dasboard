import { memo } from 'react'
import { Link } from 'react-router'
import { useDispatch } from 'react-redux'
import { changerStatut } from '../store/signalementsSlice.js'
import BadgeStatut from './BadgeStatut.jsx'

function SignalementCard({ signalement }) {
  const dispatch = useDispatch()
  const { id, titre, categorie, quartier, statut, urgent } = signalement

  return (
    <article className="carte">
      <h2>{titre}</h2>
      <p className="categorie">{categorie} · {quartier}</p>
      <p>
        <BadgeStatut statut={statut} />
        <span className={urgent ? 'badge badge-urgent' : 'badge badge-normal'}>
          {urgent ? 'Urgent' : 'Normal'}
        </span>
      </p>
      <Link to={'/signalements/' + id}>Voir le détail</Link>
      <div className="actions">
        <button
          type="button"
          disabled={statut !== 'Nouveau'}
          onClick={() => dispatch(changerStatut({ id, statut: 'En cours' }))}
        >
          Prendre en charge
        </button>
        <button
          type="button"
          disabled={statut !== 'En cours'}
          onClick={() => dispatch(changerStatut({ id, statut: 'Résolu' }))}
        >
          Résoudre
        </button>
      </div>
    </article>
  )
}

export default memo(SignalementCard)
