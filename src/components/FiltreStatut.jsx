const statuts = ['Tous', 'Nouveau', 'En cours', 'Résolu']

function FiltreStatut({ statutChoisi, onChoisir }) {
  return (
    <div className="filtres">
      {statuts.map((statut) => (
        <button
          key={statut}
          type="button"
          className={statut === statutChoisi ? 'actif' : 'secondaire'}
          onClick={() => onChoisir(statut)}
        >
          {statut}
        </button>
      ))}
    </div>
  )
}

export default FiltreStatut
