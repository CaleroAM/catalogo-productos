import { Suspense } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Cargando } from '../components/Estado'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

// estructura que comparten todas las páginas
export default function MainLayout() {
  const { pathname } = useLocation()
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        {/* mientras llega el código de la página muestro el cargando; key reinicia el estado al cambiar de ruta */}
        <Suspense fallback={<Cargando />}>
          <Outlet key={pathname} />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
