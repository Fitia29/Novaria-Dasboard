import { Link } from 'react-router'

function NonTrouvee() {
  return (
    <section className="encadre">
      <h2>Page introuvable</h2>
      <p>Cette adresse ne correspond à aucune page.</p>
      <Link to="/">Retour au tableau de bord</Link>
    </section>
  )
}

export default NonTrouvee
