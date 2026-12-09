import useTitulo from '../hooks/useTitulo'
import { Link } from 'react-router-dom'

export default function NotFound() {
  useTitulo('Página no encontrada')
  return (
    <section className="py-20 text-center">
      <p className="text-7xl font-bold text-marca">404</p>
      <h1 className="mt-4 text-2xl font-semibold">Esta página no existe</h1>
      <Link to="/" className="mt-6 inline-block text-marca underline">Volver al inicio</Link>
    </section>
  )
}
