import { createAsyncThunk, createSlice, isAnyOf } from '@reduxjs/toolkit'
import * as service from '../services/signalementsService.js'
import { deconnecter } from './authSlice.js'

const DUREE_CACHE = 60 * 1000 // 60 secondes

export const chargerSignalements = createAsyncThunk(
  'signalements/charger',
  service.recupererSignalements,
  {
    condition: (options, { getState }) => {
      const { statut, chargeeA } = getState().signalements
      if (statut === 'chargement') {
        return false // une requête est déjà en cours
      }
      const recent = chargeeA !== null && Date.now() - chargeeA < DUREE_CACHE
      return !recent || options?.forcer === true
    },
  },
)

export const creerSignalement = createAsyncThunk('signalements/creer', service.creerSignalement)

export const changerStatut = createAsyncThunk('signalements/statut', ({ id, statut }) =>
  service.modifierStatut(id, statut),
)

const etatInitial = {
  items: [],
  statut: 'idle',
  erreur: null,
  erreurAction: null,
  chargeeA: null,
}

const signalementsSlice = createSlice({
  name: 'signalements',
  initialState: etatInitial,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(chargerSignalements.pending, (state) => {
        state.statut = 'chargement'
        state.erreur = null
      })
      .addCase(chargerSignalements.fulfilled, (state, action) => {
        state.statut = 'succes'
        state.items = action.payload
        state.chargeeA = Date.now()
      })
      .addCase(chargerSignalements.rejected, (state, action) => {
        state.statut = 'erreur'
        state.erreur = action.error.message
      })
      .addCase(creerSignalement.fulfilled, (state, action) => {
        state.items.unshift(action.payload)
      })
      .addCase(changerStatut.fulfilled, (state, action) => {
        const index = state.items.findIndex((s) => s.id === action.payload.id)
        state.items[index] = action.payload
      })
      .addCase(deconnecter, () => etatInitial)
      .addMatcher(isAnyOf(creerSignalement.pending, changerStatut.pending), (state) => {
        state.erreurAction = null
      })
      .addMatcher(isAnyOf(creerSignalement.rejected, changerStatut.rejected), (state, action) => {
        state.erreurAction = action.error.message
      })
  },
})

export default signalementsSlice.reducer
