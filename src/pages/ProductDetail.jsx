import useTitulo from '../hooks/useTitulo'
import { useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Star, Truck, ShieldCheck, Heart, ShoppingCart } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useTienda } from '../context/TiendaContext'
import useFetch from '../hooks/useFetch'
import { getProducto } from '../services/productos'
import { precio, precioConDescuento, nombreCategoria } from '../utils/formato'
import { Cargando, ErrorMensaje, SinResultados } from '../components/Estado'

export default function ProductDetail() {
  const { id } = useParams()
  const { data: p, cargando, error, reintentar } = useFetch(() => getProducto(id), [id])
  const [foto, setFoto] = useState(0)
  useTitulo(p?.title)
  const { usuario } = useAuth()
  const { idsFavoritos, carrito, dispatch } = useTienda()
  const navigate = useNavigate()
  const [aviso, setAviso] = useState('')

  if (cargando) return <Cargando texto="Cargando producto..." />
  if (error?.status === 404) {
    return (
      <SinResultados texto={<>Este producto no existe o ya no está disponible. <Link to="/catalogo" className="text-marca underline">Ver el catálogo</Link></>} />
    )
  }
  if (error) return <ErrorMensaje error={error} onReintentar={reintentar} />

  const esFavorito = idsFavoritos.has(p.id)
  const enCarrito = carrito.find((i) => i.id === p.id)?.cantidad || 0

  // favoritos y carrito son solo para usuarios con sesión
  const conSesion = (accion) => () => {
    if (!usuario) return navigate('/login', { state: { desde: `/producto/${p.id}` } })
    accion()
  }
  const datosBasicos = {
    id: p.id, title: p.title, price: p.price, discountPercentage: p.discountPercentage,
    rating: p.rating, thumbnail: p.thumbnail, category: p.category, brand: p.brand, stock: p.stock,
  }

  return (
    <section>
      <Link to="/catalogo" className="mb-6 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-marca">
        <ArrowLeft size={16} /> Volver al catálogo
      </Link>

      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <div className="aspect-square rounded-2xl border border-slate-200 bg-white">
            <img src={p.images[foto] || p.thumbnail} alt={p.title} className="h-full w-full object-contain p-6" />
          </div>
          {p.images.length > 1 && (
            <div className="mt-3 flex gap-2">
              {p.images.map((img, i) => (
                <button key={img} onClick={() => setFoto(i)} className={`h-16 w-16 rounded-lg border-2 bg-white ${i === foto ? 'border-marca' : 'border-transparent'}`}>
                  <img src={img} alt="" className="h-full w-full object-contain p-1" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <Link to={`/catalogo?categoria=${p.category}`} className="text-sm font-medium text-marca">{nombreCategoria(p.category)}</Link>
          <h1 className="mt-1 text-3xl font-bold">{p.title}</h1>
          {p.brand && <p className="text-slate-500">{p.brand}</p>}
          <p className="mt-2 flex items-center gap-1 text-amber-500">
            <Star size={16} fill="currentColor" /> {p.rating.toFixed(1)}
            <span className="text-slate-400">· {p.reviews?.length || 0} reseñas</span>
          </p>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-marca">{precio(precioConDescuento(p))}</span>
            {p.discountPercentage >= 5 && <span className="text-slate-400 line-through">{precio(p.price)}</span>}
          </div>
          <p className={`mt-1 text-sm ${p.stock > 10 ? 'text-emerald-600' : 'text-amber-600'}`}>
            {p.stock > 10 ? 'Disponible' : `¡Solo quedan ${p.stock}!`}
          </p>

          <div className="mt-6 flex gap-3">
            <button
              onClick={conSesion(() => {
                dispatch({ type: 'agregar_carrito', payload: datosBasicos })
                setAviso('¡Agregado al carrito!')
              })}
              disabled={enCarrito >= p.stock}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-marca py-3 font-semibold text-white hover:bg-marca-oscuro disabled:opacity-50"
            >
              <ShoppingCart size={18} /> Agregar al carrito {enCarrito > 0 && `(${enCarrito})`}
            </button>
            <button
              onClick={conSesion(() => dispatch({ type: 'toggle_favorito', payload: datosBasicos }))}
              className={`rounded-xl border px-4 ${esFavorito ? 'border-rose-200 bg-rose-50 text-rose-500' : 'border-slate-300 text-slate-500'}`}
              aria-label="Favorito"
            >
              <Heart size={20} fill={esFavorito ? 'currentColor' : 'none'} />
            </button>
          </div>
          {aviso && <p className="mt-2 text-sm text-emerald-600">{aviso}</p>}

          <p className="mt-6 leading-relaxed text-slate-600">{p.description}</p>

          <ul className="mt-6 space-y-2 text-sm text-slate-600">
            <li className="flex items-center gap-2"><Truck size={16} /> {p.shippingInformation}</li>
            <li className="flex items-center gap-2"><ShieldCheck size={16} /> {p.warrantyInformation}</li>
          </ul>
        </div>
      </div>

      {p.reviews?.length > 0 && (
        <div className="mt-12">
          <h2 className="text-xl font-semibold">Reseñas</h2>
          <ul className="mt-4 grid gap-3 md:grid-cols-3">
            {p.reviews.map((r, i) => (
              <li key={i} className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-amber-500">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</p>
                <p className="mt-1">{r.comment}</p>
                <p className="mt-2 text-xs text-slate-400">{r.reviewerName}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}
