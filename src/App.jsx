import { lazy } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import RutaProtegida from './components/RutaProtegida'
import ErrorBoundary from './components/ErrorBoundary'
import { AuthProvider } from './context/AuthContext'
import { TiendaProvider } from './context/TiendaContext'

// cada página se descarga hasta que la visitas (code splitting)
const Home = lazy(() => import('./pages/Home'))
const Catalog = lazy(() => import('./pages/Catalog'))
const ProductDetail = lazy(() => import('./pages/ProductDetail'))
const Login = lazy(() => import('./pages/Login'))
const Perfil = lazy(() => import('./pages/Perfil'))
const Favoritos = lazy(() => import('./pages/Favoritos'))
const Carrito = lazy(() => import('./pages/Carrito'))
const Checkout = lazy(() => import('./pages/Checkout'))
const NotFound = lazy(() => import('./pages/NotFound'))

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <TiendaProvider>
            <Routes>
              <Route element={<MainLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/catalogo" element={<Catalog />} />
                <Route path="/producto/:id" element={<ProductDetail />} />
                <Route path="/login" element={<Login />} />
                {/* rutas privadas: solo con sesión iniciada */}
                <Route element={<RutaProtegida />}>
                  <Route path="/perfil" element={<Perfil />} />
                  <Route path="/favoritos" element={<Favoritos />} />
                  <Route path="/carrito" element={<Carrito />} />
                  <Route path="/checkout" element={<Checkout />} />
                </Route>
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </TiendaProvider>
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  )
}
