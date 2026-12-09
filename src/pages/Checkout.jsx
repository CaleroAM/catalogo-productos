import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { CircleCheck } from 'lucide-react'
import { checkoutSchema } from '../schemas/formularios'
import { useAuth } from '../context/AuthContext'
import { useTienda } from '../context/TiendaContext'
import { crearPedido } from '../services/auth'
import { precio, precioConDescuento } from '../utils/formato'
import Campo from '../components/Campo'
import { ErrorMensaje } from '../components/Estado'

export default function Checkout() {
  const { usuario, token } = useAuth()
  const { carrito, dispatch } = useTienda()
  const [pedido, setPedido] = useState(null)
  const [errorServidor, setErrorServidor] = useState(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(checkoutSchema),
    mode: 'onTouched',
    defaultValues: {
      nombre: `${usuario.firstName} ${usuario.lastName}`,
      email: usuario.email,
      telefono: '',
      direccion: '',
      cp: '',
      pago: undefined,
      terminos: false,
    },
  })

  if (pedido) {
    return (
      <section className="mx-auto max-w-md py-12 text-center">
        <CircleCheck size={56} className="mx-auto text-emerald-500" />
        <h1 className="mt-4 text-3xl font-bold">¡Pedido confirmado!</h1>
        <p className="mt-2 text-slate-600">Tu número de pedido es <b>#{pedido.id}</b> por {precio(pedido.discountedTotal)}.</p>
        <Link to="/catalogo" className="mt-6 inline-block rounded-xl bg-marca px-5 py-2.5 font-semibold text-white">Seguir comprando</Link>
      </section>
    )
  }

  if (carrito.length === 0) return <Navigate to="/carrito" replace />

  const total = carrito.reduce((t, i) => t + precioConDescuento(i) * i.cantidad, 0)

  const enviar = async () => {
    setErrorServidor(null)
    try {
      const respuesta = await crearPedido(usuario.id, carrito, token)
      setPedido(respuesta)
      dispatch({ type: 'vaciar_carrito' })
    } catch (err) {
      setErrorServidor(err)
    }
  }

  return (
    <section>
      <h1 className="text-3xl font-bold">Finalizar compra</h1>
      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_320px]">
        <form onSubmit={handleSubmit(enviar)} noValidate className="grid gap-4 rounded-2xl bg-white p-6 shadow-sm md:grid-cols-2">
          <Campo label="Nombre completo" registro={register('nombre')} error={errors.nombre} className="md:col-span-2" />
          <Campo label="Correo" type="email" registro={register('email')} error={errors.email} />
          <Campo label="Teléfono (10 dígitos)" inputMode="numeric" registro={register('telefono')} error={errors.telefono} />
          <Campo label="Dirección" registro={register('direccion')} error={errors.direccion} className="md:col-span-2" />
          <Campo label="Código postal" inputMode="numeric" registro={register('cp')} error={errors.cp} />

          <div>
            <label htmlFor="pago" className="mb-1 block text-sm font-medium text-slate-700">Método de pago</label>
            <select id="pago" {...register('pago')} defaultValue="" className={`w-full rounded-xl border px-4 py-2.5 ${errors.pago ? 'border-rose-400' : 'border-slate-300'}`}>
              <option value="" disabled>Elige uno...</option>
              <option value="efectivo">Efectivo al recibir</option>
              <option value="transferencia">Transferencia</option>
              <option value="tienda">Pago en tienda de conveniencia</option>
            </select>
            {errors.pago && <p className="mt-1 text-sm text-rose-600">{errors.pago.message}</p>}
          </div>

          <div className="md:col-span-2">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" {...register('terminos')} /> Acepto los términos y condiciones
            </label>
            {errors.terminos && <p className="mt-1 text-sm text-rose-600">{errors.terminos.message}</p>}
          </div>

          {errorServidor && <div className="md:col-span-2"><ErrorMensaje error={errorServidor} /></div>}

          <button disabled={isSubmitting} className="rounded-xl bg-marca py-3 font-semibold text-white hover:bg-marca-oscuro disabled:opacity-50 md:col-span-2">
            {isSubmitting ? 'Enviando pedido...' : `Confirmar pedido · ${precio(total)}`}
          </button>
        </form>

        <aside className="h-fit rounded-2xl bg-white p-5 shadow-sm">
          <h2 className="font-semibold">Resumen</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {carrito.map((i) => (
              <li key={i.id} className="flex justify-between gap-2">
                <span className="truncate">{i.cantidad} × {i.title}</span>
                <span>{precio(precioConDescuento(i) * i.cantidad)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex justify-between border-t pt-3 font-semibold"><span>Total</span>{precio(total)}</p>
        </aside>
      </div>
    </section>
  )
}
