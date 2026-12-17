import { requete } from './api.js'

export function connexion(nom, motDePasse) {
  return requete('/api/login', {
    method: 'POST',
    body: JSON.stringify({ nom, motDePasse }),
  })
}
