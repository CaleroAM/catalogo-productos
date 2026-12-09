// Cliente base para hablar con el backend (DummyJSON)
export const API_URL = import.meta.env.VITE_API_URL || 'https://dummyjson.com'

export async function apiFetch(ruta, opciones = {}) {
  const res = await fetch(`${API_URL}${ruta}`, {
    ...opciones,
    headers: { 'Content-Type': 'application/json', ...opciones.headers },
  })
  if (!res.ok) {
    throw new Error(`Error ${res.status} al pedir ${ruta}`)
  }
  return res.json()
}
