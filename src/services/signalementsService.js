import { requete } from './api.js'
import { depuisApi, versApi } from './adaptateurs.js'

export async function recupererSignalements() {
  const liste = await requete('/api/signalements')
  return liste.map(depuisApi)
}

export async function creerSignalement(signalement) {
  const cree = await requete('/api/signalements', {
    method: 'POST',
    body: JSON.stringify(versApi(signalement)),
  })
  return depuisApi(cree)
}

export async function modifierStatut(id, statut) {
  const modifie = await requete('/api/signalements/' + id, {
    method: 'PATCH',
    body: JSON.stringify({ statut }),
  })
  return depuisApi(modifie)
}
