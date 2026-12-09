import { apiFetch } from './api'

// el backend regresa accessToken, refreshToken y los datos básicos del usuario
export const login = (username, password) =>
  apiFetch('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username, password, expiresInMins: 60 }),
  })

// el backend valida el token y regresa el usuario completo (401 si no sirve)
export const getMe = (token) => apiFetch('/auth/me', { token })

export const refrescarToken = (refreshToken) =>
  apiFetch('/auth/refresh', {
    method: 'POST',
    body: JSON.stringify({ refreshToken, expiresInMins: 60 }),
  })

// ruta protegida del lado del backend: sin token responde 401
export const getPedidos = (userId, token) => apiFetch(`/auth/carts/user/${userId}`, { token })
