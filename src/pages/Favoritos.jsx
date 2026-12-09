import useTitulo from '../hooks/useTitulo'
import { useTienda } from '../context/TiendaContext'
import ProductCard from '../components/ProductCard'
import { SinResultados } from '../components/Estado'

export default function Favoritos() {
  useTitulo('Favoritos')
  const { favoritos } = useTienda()
  return (
    <section>
      <h1 className="text-3xl font-bold">Mis favoritos ❤️</h1>
      {favoritos.length === 0 ? (
        <SinResultados texto="Aún no tienes favoritos. Dale ❤️ a un producto desde su detalle." />
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {favoritos.map((p) => <ProductCard key={p.id} producto={p} />)}
        </div>
      )}
    </section>
  )
}
