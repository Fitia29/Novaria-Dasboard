const URL_API = import.meta.env.VITE_API_URL ?? ''
const INJOIGNABLE = 'Serveur injoignable : vérifiez que le serveur de test est lancé (port 3001)'

export class ApiError extends Error {
  constructor(statut, message) {
    super(message)
    this.statut = statut
  }
}

let lireToken = () => null
let surNonAuthentifie = () => {}

export function configurerApi({ token, nonAuthentifie }) {
  lireToken = token
  surNonAuthentifie = nonAuthentifie
}

function messagePour(statut, messageServeur) {
  if (statut === 404) {
    return 'Ressource introuvable'
  }
  if (statut >= 500) {
    return 'Erreur du serveur, réessayez plus tard'
  }
  return messageServeur ?? 'Erreur ' + statut
}

export async function requete(chemin, options = {}) {
  const headers = { 'Content-Type': 'application/json' }
  const token = lireToken()
  if (token) {
    headers.Authorization = 'Bearer ' + token
  }

  let reponse
  try {
    reponse = await fetch(URL_API + chemin, { ...options, headers })
  } catch {
    throw new ApiError(0, INJOIGNABLE)
  }

  const donnees = await reponse.json().catch(() => null)
  if (reponse.status >= 500 && donnees === null) {
    // réponse du proxy, pas de l’API : le serveur est arrêté
    throw new ApiError(0, INJOIGNABLE)
  }
  if (!reponse.ok) {
    if (reponse.status === 401) {
      surNonAuthentifie()
    }
    throw new ApiError(reponse.status, messagePour(reponse.status, donnees?.message))
  }
  return donnees
}
