import { apiFetch } from './api'
import { listaProductosSchema, productoSchema, categoriasSchema } from '../schemas/api'

export const POR_PAGINA = 12
const CAMPOS = 'title,price,discountPercentage,rating,thumbnail,category,brand,stock'

// trae productos con búsqueda, categoría, orden y paginación
export function getProductos({ q = '', categoria = '', orden = '', pagina = 1 } = {}) {
  const params = new URLSearchParams({
    limit: POR_PAGINA,
    skip: (pagina - 1) * POR_PAGINA,
    select: CAMPOS,
  })
  if (orden) {
    const [sortBy, order] = orden.split('-')
    params.set('sortBy', sortBy)
    params.set('order', order)
  }

  const opciones = { schema: listaProductosSchema }
  if (q) {
    params.set('q', q)
    return apiFetch(`/products/search?${params}`, opciones)
  }
  if (categoria) return apiFetch(`/products/category/${categoria}?${params}`, opciones)
  return apiFetch(`/products?${params}`, opciones)
}

export const getProducto = (id) => apiFetch(`/products/${id}`, { schema: productoSchema })

export const getCategorias = () => apiFetch('/products/categories', { schema: categoriasSchema })

export const getDestacados = () =>
  apiFetch(`/products?limit=4&sortBy=rating&order=desc&select=${CAMPOS}`, { schema: listaProductosSchema })
