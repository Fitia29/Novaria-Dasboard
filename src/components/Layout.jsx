import { NavLink, Outlet, useNavigate } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { deconnecter } from '../store/authSlice.js'
import { selectAgent } from '../store/selectors.js'

function Layout() {
  const agent = useSelector(selectAgent)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  function seDeconnecter() {
    dispatch(deconnecter())
    navigate('/connexion')
  }

  return (
    <>
      <header className="entete">
        <h1>Novaria Signal</h1>
        <p>Tableau de bord des services municipaux</p>
      </header>
      <nav className="menu" aria-label="Navigation principale">
        <NavLink to="/" end>Tableau de bord</NavLink>
        <NavLink to="/signalements" end>Signalements</NavLink>
        <NavLink to="/signalements/nouveau">Nouveau signalement</NavLink>
        <NavLink to="/statistiques">Statistiques</NavLink>
        <span className="menu-droite">
          <span>Agent : {agent}</span>
          <button type="button" className="secondaire" onClick={seDeconnecter}>
            Se déconnecter
          </button>
        </span>
      </nav>
      <main>
        <Outlet />
      </main>
    </>
  )
}

export default Layout
