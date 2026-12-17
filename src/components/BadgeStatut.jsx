function classeStatut(statut) {
  if (statut === 'Nouveau') {
    return 'badge statut-nouveau'
  }
  if (statut === 'En cours') {
    return 'badge statut-en-cours'
  }
  return 'badge statut-resolu'
}

function BadgeStatut({ statut }) {
  return <span className={classeStatut(statut)}>{statut}</span>
}

export default BadgeStatut
