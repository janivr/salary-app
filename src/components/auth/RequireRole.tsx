
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
type Props = { children: JSX.Element; roles: string[] }
export default function RequireRole({ children, roles }: Props){
  const { isAuthenticated } = useAuth()
  const { user } = useAuth()
  const loc = useLocation()
  if(!isAuthenticated) return <Navigate to="/login" replace state={{ from: loc.pathname }} />
  const has = (user?.roles || []).some(r => roles.includes(r))
  if(!has) return <Navigate to="/app" replace />
  return children
}
