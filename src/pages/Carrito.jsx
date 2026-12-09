import { Link } from 'react-router-dom'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { useTienda } from '../context/TiendaContext'
import { precio, precioConDescuento } from '../utils/formato'
import { SinResultados } from '../components/Estado'

export default function Carrito() {
  const { carrito, dispatch } = useTienda()
  const total = carrito.reduce((t, i) => t + precioConDescuento(i) * i.cantidad, 0)
  const cambiar = (id, cantidad) => dispatch({ type: 'cambiar_cantidad', payload: { id, cantidad } })

  if (carrito.length === 0) {
    return (
      <section>
        <h1 className="text-3xl font-bold">Mi carrito 🛒</h1>
        <SinResultados texto="Tu carrito está vacío." />
        <p className="text-center"><Link to="/catalogo" className="text-marca underline">Ir al catálogo</Link></p>
      </section>
    )
  }

  return (
    <section>
      <h1 className="text-3xl font-bold">Mi carrito 🛒</h1>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
        <ul className="space-y-3">
          {carrito.map((i) => (
            <li key={i.id} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-3">
              <img src={i.thumbnail} alt={i.title} className="h-20 w-20 rounded-xl bg-slate-100 object-contain p-1" />
              <div className="flex-1">
                <Link to={`/producto/${i.id}`} className="font-medium hover:text-marca">{i.title}</Link>
                <p className="text-sm text-slate-500">{precio(precioConDescuento(i))} c/u</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => cambiar(i.id, i.cantidad - 1)} className="rounded-lg border p-1" aria-label="Quitar uno"><Minus size={14} /></button>
                <span className="w-6 text-center">{i.cantidad}</span>
                <button onClick={() => cambiar(i.id, i.cantidad + 1)} disabled={i.cantidad >= i.stock} className="rounded-lg border p-1 disabled:opacity-30" aria-label="Agregar uno"><Plus size={14} /></button>
              </div>
              <button onClick={() => cambiar(i.id, 0)} className="p-2 text-slate-400 hover:text-rose-500" aria-label="Eliminar"><Trash2 size={18} /></button>
            </li>
          ))}
        </ul>
        <aside className="h-fit rounded-2xl bg-white p-5 shadow-sm">
          <p className="flex justify-between text-lg"><span>Total</span><b>{precio(total)}</b></p>
          <Link to="/checkout" className="mt-4 block w-full rounded-xl bg-marca py-3 text-center font-semibold text-white hover:bg-marca-oscuro">Finalizar compra</Link>
          <button onClick={() => dispatch({ type: 'vaciar_carrito' })} className="mt-2 w-full rounded-xl border py-2 text-sm text-slate-600 hover:bg-slate-50">Vaciar carrito</button>
        </aside>
      </div>
    </section>
  )
}
