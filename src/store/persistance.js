const CLE = 'novaria-session'

export function chargerSession() {
  try {
    const texte = sessionStorage.getItem(CLE)
    if (texte === null) {
      return undefined
    }
    const { agent, token } = JSON.parse(texte)
    return { auth: { agent, token, statut: 'succes', erreur: null } }
  } catch {
    return undefined
  }
}

export function sauvegarderSession({ agent, token }) {
  try {
    if (token === null) {
      sessionStorage.removeItem(CLE)
    } else {
      sessionStorage.setItem(CLE, JSON.stringify({ agent, token }))
    }
  } catch {
    // stockage indisponible : on continue sans sauvegarder
  }
}
