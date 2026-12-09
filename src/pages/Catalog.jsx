import useTitulo from '../hooks/useTitulo'
import { useState, useEffect, useCallback, useMemo } from 'react'
import useDebounce from '../hooks/useDebounce'
import { useSearchParams } from 'react-router-dom'
import { busquedaSchema } from '../schemas/formularios'
import { Search } from 'lucide-react'
import useFetch from '../hooks/useFetch'
import { getProductos, getCategorias, POR_PAGINA } from '../services/productos'
import ProductCard from '../components/ProductCard'
import { Cargando, ErrorMensaje, SinResultados } from '../components/Estado'

const ORDENES = [
  { valor: '', texto: 'Relevancia' },
  { valor: 'price-asc', texto: 'Precio: menor a mayor' },
  { valor: 'price-desc', texto: 'Precio: mayor a menor' },
  { valor: 'rating-desc', texto: 'Mejor calificados' },
]

export default function Catalog() {
  useTitulo('Catálogo')
  // los filtros viven en la URL, así se pueden compartir o recargar
  const [params, setParams] = useSearchParams()
  const q = params.get('q') || ''
  const categoria = params.get('categoria') || ''
  const orden = params.get('orden') || ''
  const pagina = Number(params.get('pagina')) || 1

  const categorias = useFetch(getCategorias, [])
  const { data, cargando, error, reintentar } = useFetch(
    () => getProductos({ q, categoria, orden, pagina }),
    [q, categoria, orden, pagina]
  )

  // useCallback: la función no se crea de nuevo en cada render
  const cambiar = useCallback((clave, valor) => {
    setParams((actuales) => {
      const nuevos = new URLSearchParams(actuales)
      if (valor) nuevos.set(clave, valor)
      else nuevos.delete(clave)
      if (clave !== 'pagina') nuevos.delete('pagina')
      // la API no deja buscar y filtrar por categoría al mismo tiempo
      if (clave === 'q' && valor) nuevos.delete('categoria')
      if (clave === 'categoria' && valor) nuevos.delete('q')
      return nuevos
    })
  }, [setParams])

  // búsqueda mientras escribes, pero solo pide a la API cuando dejas de teclear
  const [texto, setTexto] = useState(q)
  const textoDebounced = useDebounce(texto, 400)
  // la validación con Zod se calcula al vuelo, no necesita su propio estado
  const validacion = useMemo(() => busquedaSchema.safeParse({ q: textoDebounced }), [textoDebounced])
  const errorBusqueda = validacion.success ? '' : validacion.error.issues[0].message
  useEffect(() => {
    if (validacion.success && validacion.data.q !== q) cambiar('q', validacion.data.q)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [validacion])

  const totalPaginas = useMemo(() => (data ? Math.ceil(data.total / POR_PAGINA) : 1), [data])

  return (
    <section>
      <h1 className="text-3xl font-bold">Catálogo</h1>

      <div className="mt-6 grid gap-3 md:grid-cols-[1fr_220px_220px]">
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-3 focus-within:border-marca"
        >
          <Search size={18} className="text-slate-400" />
          <input name="q" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Buscar productos..." className="flex-1 py-2.5 outline-none" />
        </form>
        <select value={categoria} onChange={(e) => { if (e.target.value) setTexto(''); cambiar('categoria', e.target.value) }} className="rounded-xl border border-slate-300 bg-white px-3 py-2.5">
          <option value="">Todas las categorías</option>
          {categorias.data?.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
        </select>
        <select value={orden} onChange={(e) => cambiar('orden', e.target.value)} className="rounded-xl border border-slate-300 bg-white px-3 py-2.5">
          {ORDENES.map((o) => <option key={o.valor} value={o.valor}>{o.texto}</option>)}
        </select>
      </div>

      {errorBusqueda && <p className="mt-2 text-sm text-rose-600">{errorBusqueda}</p>}
      {categorias.error && <p className="mt-2 text-sm text-amber-600">No se pudieron cargar las categorías.</p>}

      {data && !cargando && (
        <p className="mt-4 text-sm text-slate-500">
          {data.total} productos {q && <>para “{q}”</>}
        </p>
      )}

      <div className="mt-4">
        {cargando && <Cargando texto="Cargando productos..." />}
        {error && <ErrorMensaje error={error} onReintentar={reintentar} />}
        {data && !cargando && data.products.length === 0 && <SinResultados />}
        {data && !cargando && data.products.length > 0 && (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {data.products.map((p) => <ProductCard key={p.id} producto={p} />)}
          </div>
        )}
      </div>

      {totalPaginas > 1 && (
        <div className="mt-8 flex items-center justify-center gap-3">
          <button disabled={pagina <= 1} onClick={() => cambiar('pagina', pagina - 1)} className="rounded-lg border px-4 py-2 disabled:opacity-40">Anterior</button>
          <span className="text-sm text-slate-500">Página {pagina} de {totalPaginas}</span>
          <button disabled={pagina >= totalPaginas} onClick={() => cambiar('pagina', pagina + 1)} className="rounded-lg border px-4 py-2 disabled:opacity-40">Siguiente</button>
        </div>
      )}
    </section>
  )
}
