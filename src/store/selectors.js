import { createSelector } from '@reduxjs/toolkit'

export const selectSignalements = (state) => state.signalements.items
export const selectStatutSignalements = (state) => state.signalements.statut
export const selectErreurSignalements = (state) => state.signalements.erreur
export const selectErreurAction = (state) => state.signalements.erreurAction
export const selectAgent = (state) => state.auth.agent
export const selectToken = (state) => state.auth.token
export const selectConnecte = (state) => state.auth.token !== null
export const selectStatutConnexion = (state) => state.auth.statut
export const selectErreurConnexion = (state) => state.auth.erreur

export const selectSignalementParId = (state, id) =>
  selectSignalements(state).find((s) => s.id === id)

export const selectStatistiques = createSelector([selectSignalements], (liste) => ({
  total: liste.length,
  nouveaux: liste.filter((s) => s.statut === 'Nouveau').length,
  enCours: liste.filter((s) => s.statut === 'En cours').length,
  resolus: liste.filter((s) => s.statut === 'Résolu').length,
  urgents: liste.filter((s) => s.urgent).length,
}))

export const selectParCategorie = createSelector([selectSignalements], (liste) => {
  const parCategorie = {}
  for (const s of liste) {
    parCategorie[s.categorie] = (parCategorie[s.categorie] ?? 0) + 1
  }
  return Object.entries(parCategorie).map(([categorie, total]) => ({ categorie, total }))
})
