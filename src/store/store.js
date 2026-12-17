import { configureStore } from '@reduxjs/toolkit'
import signalementsReducer from './signalementsSlice.js'
import authReducer from './authSlice.js'
import { chargerSession, sauvegarderSession } from './persistance.js'

export const store = configureStore({
  reducer: {
    signalements: signalementsReducer,
    auth: authReducer,
  },
  preloadedState: chargerSession(),
})

store.subscribe(() => sauvegarderSession(store.getState().auth))
