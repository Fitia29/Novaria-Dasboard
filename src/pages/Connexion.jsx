import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { seConnecter } from '../store/authSlice.js'
import { chargerSignalements } from '../store/signalementsSlice.js'
import { selectErreurConnexion, selectStatutConnexion } from '../store/selectors.js'

function Connexion() {
  const [nom, setNom] = useState('')
  const [motDePasse, setMotDePasse] = useState('')
  const statut = useSelector(selectStatutConnexion)
  const erreur = useSelector(selectErreurConnexion)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  async function valider(event) {
    event.preventDefault()
    if (nom.trim() === '') {
      return
    }
    const resultat = await dispatch(seConnecter({ nom: nom.trim(), motDePasse }))
    if (seConnecter.fulfilled.match(resultat)) {
      dispatch(chargerSignalements())
      navigate('/')
    }
  }

  return (
    <>
      <header className="entete">
        <h1>Novaria Signal</h1>
        <p>Accès réservé aux agents des services municipaux</p>
      </header>
      <form className="formulaire" onSubmit={valider}>
        <label htmlFor="nom">Nom de l’agent</label>
        <input id="nom" type="text" value={nom} onChange={(e) => setNom(e.target.value)} />
        <label htmlFor="mdp">Mot de passe</label>
        <input
          id="mdp"
          type="password"
          value={motDePasse}
          onChange={(e) => setMotDePasse(e.target.value)}
        />
        {erreur && <p className="erreur" role="alert">{erreur}</p>}
        <button type="submit" disabled={statut === 'chargement'}>Se connecter</button>
      </form>
    </>
  )
}

export default Connexion
