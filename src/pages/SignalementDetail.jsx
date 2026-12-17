import { Link, useParams } from 'react-router'
import { useSelector } from 'react-redux'
import { selectSignalementParId, selectStatutSignalements } from '../store/selectors.js'
import BadgeStatut from '../components/BadgeStatut.jsx'
import EtatChargement from '../components/EtatChargement.jsx'

function SignalementDetail() {
  const { id } = useParams()
  const signalement = useSelector((state) => selectSignalementParId(state, id))
  const statut = useSelector(selectStatutSignalements)

  if (statut !== 'succes') {
    return <EtatChargement />
  }

  if (!signalement) {
    return (
      <section className="encadre">
        <h2>Signalement introuvable</h2>
        <p>Aucun signalement ne porte la référence {id}.</p>
        <Link to="/signalements">Retour à la liste</Link>
      </section>
    )
  }

  return (
    <article className="carte detail">
      <h2>{signalement.titre}</h2>
      <p className="categorie">
        {signalement.categorie} · {signalement.quartier}
      </p>
      <p>
        <BadgeStatut statut={signalement.statut} />
        {signalement.urgent && <span className="badge badge-urgent">Urgent</span>}
      </p>
      <p className="description">{signalement.description}</p>
      <p>Signalé le {signalement.signaleLe}.</p>
      <p>Photo jointe : {signalement.photo ? 'oui' : 'non'}</p>
      <Link to="/signalements">← Retour à la liste</Link>
    </article>
  )
}

export default SignalementDetail
