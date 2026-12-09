import useTitulo from '../hooks/useTitulo'
import { Mail, Phone, MapPin, Briefcase } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import useFetch from '../hooks/useFetch'
import { getPedidos } from '../services/auth'
import { precio } from '../utils/formato'
import { Cargando, ErrorMensaje } from '../components/Estado'

export default function Perfil() {
  useTitulo('Mi perfil')
  const { usuario, token } = useAuth()
  // estos pedidos vienen de una ruta del backend que también pide el token
  const pedidos = useFetch(() => getPedidos(usuario.id, token), [usuario.id])

  return (
    <section>
      <div className="flex flex-col items-center gap-6 rounded-3xl bg-white p-8 shadow-sm md:flex-row">
        <img src={usuario.image} alt={usuario.firstName} className="h-28 w-28 rounded-full bg-slate-100" />
        <div className="text-center md:text-left">
          <h1 className="text-3xl font-bold">{usuario.firstName} {usuario.lastName}</h1>
          <p className="text-slate-500">@{usuario.username}</p>
          <ul className="mt-4 grid gap-2 text-sm text-slate-600 md:grid-cols-2">
            <li className="flex items-center gap-2"><Mail size={16} /> {usuario.email}</li>
            <li className="flex items-center gap-2"><Phone size={16} /> {usuario.phone}</li>
            <li className="flex items-center gap-2"><MapPin size={16} /> {usuario.address?.city}, {usuario.address?.state}</li>
            <li className="flex items-center gap-2"><Briefcase size={16} /> {usuario.company?.title}</li>
          </ul>
        </div>
      </div>

      <h2 className="mt-10 text-xl font-semibold">Pedidos anteriores</h2>
      {pedidos.cargando && <Cargando />}
      {pedidos.error && <ErrorMensaje error={pedidos.error} onReintentar={pedidos.reintentar} />}
      {pedidos.data?.carts.length === 0 && <p className="mt-2 text-slate-500">Todavía no tienes pedidos.</p>}
      <div className="mt-4 space-y-4">
        {pedidos.data?.carts.map((c) => (
          <div key={c.id} className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="flex justify-between text-sm text-slate-500">
              <span>Pedido #{c.id} · {c.totalQuantity} artículos</span>
              <span className="font-semibold text-slate-800">{precio(c.discountedTotal)}</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {c.products.map((p) => (
                <img key={p.id} src={p.thumbnail} alt={p.title} title={p.title} className="h-14 w-14 rounded-lg bg-slate-100 object-contain p-1" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
