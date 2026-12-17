import { Link } from 'react-router'
import { useSelector } from 'react-redux'
import { selectStatistiques, selectStatutSignalements } from '../store/selectors.js'
import EtatChargement from '../components/EtatChargement.jsx'
import StatCard from '../components/StatCard.jsx'

function TableauDeBord() {
  const stats = useSelector(selectStatistiques)
  const statut = useSelector(selectStatutSignalements)

  if (statut !== 'succes') {
    return <EtatChargement />
  }

  return (
    <>
      <div className="stats">
        <StatCard libelle="Signalements" valeur={stats.total} />
        <StatCard libelle="Nouveaux" valeur={stats.nouveaux} />
        <StatCard libelle="En cours" valeur={stats.enCours} />
        <StatCard libelle="Urgents" valeur={stats.urgents} />
      </div>
      <Link to="/signalements">Voir les signalements</Link>
    </>
  )
}

export default TableauDeBord
