import { Navigate, Outlet } from 'react-router'
import { useSelector } from 'react-redux'
import { selectConnecte } from '../store/selectors.js'

function RouteProtegee() {
  const connecte = useSelector(selectConnecte)
  if (!connecte) {
    return <Navigate to="/connexion" replace />
  }
  return <Outlet />
}

export default RouteProtegee
