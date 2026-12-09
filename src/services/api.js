// Cliente base para hablar con el backend (DummyJSON)
export const API_URL = import.meta.env.VITE_API_URL || 'https://dummyjson.com'

// error con un mensaje entendible para el usuario según lo que pasó
export class ApiError extends Error {
  constructor(status, mensaje) {
    super(mensaje)
    this.name = 'ApiError'
    this.status = status
  }
}

const MENSAJES = {
  400: 'Los datos enviados no son válidos.',
  401: 'Tu sesión expiró o los datos de acceso no son correctos.',
  403: 'No tienes permiso para ver esto.',
  404: 'No encontramos lo que buscas.',
  429: 'Hiciste demasiadas peticiones, espera un momento.',
}

export async function apiFetch(ruta, { token, schema, ...opciones } = {}) {
  let res
  try {
    res = await fetch(`${API_URL}${ruta}`, {
      ...opciones,
      headers: {
        'Content-Type': 'application/json',
        // las rutas /auth/... del backend piden el token del usuario
        ...(token && { Authorization: `Bearer ${token}` }),
        ...opciones.headers,
      },
    })
  } catch {
    // fetch solo falla así cuando no hay conexión o el servidor no responde
    throw new ApiError(0, 'No hay conexión con el servidor. Revisa tu internet e intenta de nuevo.')
  }

  if (!res.ok) {
    const mensaje = MENSAJES[res.status] || (res.status >= 500 ? 'El servidor tuvo un problema, intenta más tarde.' : `Error ${res.status}`)
    throw new ApiError(res.status, mensaje)
  }

  const data = await res.json()

  // si me pasan un esquema de Zod, reviso que la respuesta venga como espero
  if (schema) {
    const resultado = schema.safeParse(data)
    if (!resultado.success) {
      console.error('Respuesta inesperada del backend', ruta, resultado.error.issues)
      throw new ApiError(-1, 'El servidor respondió con datos inesperados.')
    }
    return resultado.data
  }
  return data
}
