import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'
import { precioConDescuento } from '../utils/formato'
import { useAuth } from './AuthContext'

// favoritos y carrito de cada usuario (se guardan por id de usuario)
const TiendaContext = createContext(null)
const vacio = { favoritos: [], carrito: [] }

function reducer(state, action) {
  switch (action.type) {
    case 'cargar':
      return action.payload
    case 'toggle_favorito': {
      const p = action.payload
      const existe = state.favoritos.some((f) => f.id === p.id)
      return { ...state, favoritos: existe ? state.favoritos.filter((f) => f.id !== p.id) : [...state.favoritos, p] }
    }
    case 'agregar_carrito': {
      const p = action.payload
      const item = state.carrito.find((i) => i.id === p.id)
      const carrito = item
        ? state.carrito.map((i) => (i.id === p.id ? { ...i, cantidad: Math.min(i.cantidad + 1, p.stock) } : i))
        : [...state.carrito, { ...p, cantidad: 1 }]
      return { ...state, carrito }
    }
    case 'cambiar_cantidad': {
      const { id, cantidad } = action.payload
      const carrito = cantidad <= 0
        ? state.carrito.filter((i) => i.id !== id)
        : state.carrito.map((i) => (i.id === id ? { ...i, cantidad: Math.min(cantidad, i.stock) } : i))
      return { ...state, carrito }
    }
    case 'vaciar_carrito':
      return { ...state, carrito: [] }
    default:
      throw new Error(`Acción desconocida: ${action.type}`)
  }
}

const clave = (id) => `vitrina-tienda-${id}`

export function TiendaProvider({ children }) {
  const { usuario } = useAuth()
  const [state, dispatch] = useReducer(reducer, vacio)

  // cuando cambia el usuario cargo sus datos
  useEffect(() => {
    const guardado = usuario ? JSON.parse(localStorage.getItem(clave(usuario.id)) || 'null') : null
    dispatch({ type: 'cargar', payload: guardado || vacio })
  }, [usuario])

  useEffect(() => {
    if (usuario) localStorage.setItem(clave(usuario.id), JSON.stringify(state))
  }, [state, usuario])

  // los totales solo se recalculan cuando cambia el carrito
  const resumen = useMemo(
    () => ({
      piezas: state.carrito.reduce((t, i) => t + i.cantidad, 0),
      total: state.carrito.reduce((t, i) => t + precioConDescuento(i) * i.cantidad, 0),
    }),
    [state.carrito]
  )
  const idsFavoritos = useMemo(() => new Set(state.favoritos.map((f) => f.id)), [state.favoritos])

  // el objeto del contexto solo cambia si cambia algo de adentro
  const value = useMemo(() => ({ ...state, ...resumen, idsFavoritos, dispatch }), [state, resumen, idsFavoritos])
  return <TiendaContext.Provider value={value}>{children}</TiendaContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTienda() {
  const ctx = useContext(TiendaContext)
  if (!ctx) throw new Error('useTienda debe usarse dentro de <TiendaProvider>')
  return ctx
}
