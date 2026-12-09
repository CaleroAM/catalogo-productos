import { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react'
import * as authApi from '../services/auth'

const AuthContext = createContext(null)
const CLAVE = 'vitrina-sesion'

const sesionGuardada = () => JSON.parse(localStorage.getItem(CLAVE) || 'null')

export function AuthProvider({ children }) {
  const [sesion, setSesion] = useState(sesionGuardada) // { accessToken, refreshToken }
  const [usuario, setUsuario] = useState(null)
  // si había sesión guardada, primero hay que verificarla con el backend
  const [verificando, setVerificando] = useState(() => !!sesionGuardada())

  const guardar = (nueva) => {
    setSesion(nueva)
    if (nueva) localStorage.setItem(CLAVE, JSON.stringify(nueva))
    else localStorage.removeItem(CLAVE)
  }

  const logout = useCallback(() => {
    guardar(null)
    setUsuario(null)
  }, [])

  // al abrir la app: el backend dice si el token sigue siendo válido
  useEffect(() => {
    const inicial = sesionGuardada()
    if (!inicial) return
    authApi
      .getMe(inicial.accessToken)
      .catch(async (err) => {
        if (err.status !== 401) throw err
        // el token ya expiró: intento renovarlo con el refreshToken
        const nuevo = await authApi.refrescarToken(inicial.refreshToken)
        guardar({ accessToken: nuevo.accessToken, refreshToken: nuevo.refreshToken })
        return authApi.getMe(nuevo.accessToken)
      })
      .then(setUsuario)
      .catch(logout)
      .finally(() => setVerificando(false))
  }, [logout])

  const login = useCallback(async (username, password) => {
    const data = await authApi.login(username, password)
    guardar({ accessToken: data.accessToken, refreshToken: data.refreshToken })
    const completo = await authApi.getMe(data.accessToken)
    setUsuario(completo)
    return completo
  }, [])

  const token = sesion?.accessToken
  const value = useMemo(() => ({ usuario, token, verificando, login, logout }), [usuario, token, verificando, login, logout])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth debe usarse dentro de <AuthProvider>')
  return ctx
}
