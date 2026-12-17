import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { creerSignalement } from '../store/signalementsSlice.js'
import { selectErreurAction } from '../store/selectors.js'

function NouveauSignalement() {
  const [titre, setTitre] = useState('')
  const [quartier, setQuartier] = useState('Centre-ville')
  const [urgent, setUrgent] = useState(false)
  const erreurAction = useSelector(selectErreurAction)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  async function valider(event) {
    event.preventDefault()
    if (titre.trim() === '') {
      return
    }
    const nouveau = {
      titre: titre.trim(),
      quartier,
      urgent,
      categorie: 'Voirie',
      statut: 'Nouveau',
      photo: false,
      description: 'Signalement créé par un agent.',
    }
    const resultat = await dispatch(creerSignalement(nouveau))
    if (creerSignalement.fulfilled.match(resultat)) {
      navigate('/signalements')
    }
  }

  return (
    <form className="formulaire" onSubmit={valider}>
      <h2>Nouveau signalement</h2>
      <label htmlFor="titre">Titre</label>
      <input id="titre" type="text" value={titre} onChange={(e) => setTitre(e.target.value)} />
      <label htmlFor="quartier">Quartier</label>
      <select id="quartier" value={quartier} onChange={(e) => setQuartier(e.target.value)}>
        <option>Centre-ville</option>
        <option>Quartier Gare</option>
        <option>Parc Nord</option>
        <option>Marché</option>
      </select>
      <label>
        <input type="checkbox" checked={urgent} onChange={(e) => setUrgent(e.target.checked)} />{' '}
        Urgent
      </label>
      {erreurAction && <p className="erreur" role="alert">{erreurAction}</p>}
      <button type="submit">Créer</button>
    </form>
  )
}

export default NouveauSignalement
