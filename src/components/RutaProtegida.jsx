import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Cargando } from './Estado'

// envuelve las rutas privadas: si no hay usuario te manda al login
export default function RutaProtegida() {
  const { usuario, verificando } = useAuth()
  const location = useLocation()

  if (verificando) return <Cargando texto="Verificando tu sesión..." />
  if (!usuario) return <Navigate to="/login" replace state={{ desde: location.pathname }} />
  return <Outlet />
}
