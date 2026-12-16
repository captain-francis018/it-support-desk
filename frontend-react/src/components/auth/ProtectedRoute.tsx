
import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'

function ProtectedRoute() {
  const { user, isLoading } = useAuth()

  // Attendre la vérification de la session
  if (isLoading) {
    return <div>Chargement...</div>
  }

  // Rediriger vers la connexion si l'utilisateur n'est pas connecté
  if (!user) {
    return <Navigate to="/login" replace />
  }

  // Autoriser l'accès si l'utilisateur est connecté
  return <Outlet />
}

export default ProtectedRoute
