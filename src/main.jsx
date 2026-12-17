import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { Provider } from 'react-redux'
import { store } from './store/store.js'
import { chargerSignalements } from './store/signalementsSlice.js'
import { deconnecter } from './store/authSlice.js'
import { selectConnecte, selectToken } from './store/selectors.js'
import { configurerApi } from './services/api.js'
import './index.css'
import App from './App.jsx'

configurerApi({
  token: () => selectToken(store.getState()),
  nonAuthentifie: () => store.dispatch(deconnecter()),
})

if (selectConnecte(store.getState())) {
  store.dispatch(chargerSignalements())
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </StrictMode>,
)
