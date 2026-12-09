// Cliente base para hablar con el backend (DummyJSON)
export const API_URL = import.meta.env.VITE_API_URL || 'https://dummyjson.com'

export async function apiFetch(ruta, { token, ...opciones } = {}) {
  const res = await fetch(`${API_URL}${ruta}`, {
    ...opciones,
    headers: {
      'Content-Type': 'application/json',
      // las rutas /auth/... del backend piden el token del usuario
      ...(token && { Authorization: `Bearer ${token}` }),
      ...opciones.headers,
    },
  })
  if (!res.ok) {
    const error = new Error(`Error ${res.status} al pedir ${ruta}`)
    error.status = res.status
    throw error
  }
  return res.json()
}
