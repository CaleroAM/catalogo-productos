import useTitulo from '../hooks/useTitulo'
import { Link } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import { getDestacados } from '../services/productos'
import ProductCard from '../components/ProductCard'
import { Cargando, ErrorMensaje } from '../components/Estado'

export default function Home() {
  useTitulo()
  const { data, cargando, error, reintentar } = useFetch(getDestacados, [])

  return (
    <>
      <section className="rounded-3xl bg-gradient-to-br from-marca to-fuchsia-500 px-8 py-16 text-white">
        <h1 className="text-4xl font-bold md:text-5xl">Todo lo que buscas, en un solo lugar</h1>
        <p className="mt-4 max-w-xl text-lg text-white/90">
          Explora cientos de productos, compáralos y guarda tus favoritos.
        </p>
        <Link to="/catalogo" className="mt-8 inline-block rounded-xl bg-white px-6 py-3 font-semibold text-marca hover:bg-white/90">
          Ver catálogo
        </Link>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">⭐ Los mejor calificados</h2>
        <div className="mt-4">
          {cargando && <Cargando />}
          {error && <ErrorMensaje error={error} onReintentar={reintentar} />}
          {data && (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {data.products.map((p) => <ProductCard key={p.id} producto={p} />)}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
