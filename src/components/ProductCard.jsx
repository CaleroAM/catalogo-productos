import { memo } from 'react'
import { Link } from 'react-router-dom'
import { Star } from 'lucide-react'
import { precio, precioConDescuento } from '../utils/formato'

// memo: si el producto no cambia, la tarjeta no se vuelve a renderizar
function ProductCard({ producto }) {
  const conDescuento = producto.discountPercentage >= 5

  return (
    <Link
      to={`/producto/${producto.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative aspect-square bg-slate-100">
        <img src={producto.thumbnail} alt={producto.title} loading="lazy" className="h-full w-full object-contain p-4 transition group-hover:scale-105" />
        {conDescuento && (
          <span className="absolute left-3 top-3 rounded-full bg-rose-500 px-2 py-0.5 text-xs font-semibold text-white">
            -{Math.round(producto.discountPercentage)}%
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <p className="text-xs uppercase tracking-wide text-slate-400">{producto.brand || producto.category}</p>
        <h3 className="line-clamp-2 font-medium">{producto.title}</h3>
        <div className="mt-auto flex items-end justify-between pt-2">
          <div>
            <p className="text-lg font-bold text-marca">{precio(precioConDescuento(producto))}</p>
            {conDescuento && <p className="text-xs text-slate-400 line-through">{precio(producto.price)}</p>}
          </div>
          <span className="flex items-center gap-1 text-sm text-amber-500">
            <Star size={14} fill="currentColor" /> {producto.rating.toFixed(1)}
          </span>
        </div>
      </div>
    </Link>
  )
}

export default memo(ProductCard)
