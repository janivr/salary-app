
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
export default function ProtectedRoute({ children }: { children: JSX.Element }){
  const { isAuthenticated } = useAuth()
  const loc = useLocation()
  if(!isAuthenticated) return <Navigate to="/login" replace state={{ from: loc.pathname }} />
  return children
}
