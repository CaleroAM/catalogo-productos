import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import ProductDetail from './pages/ProductDetail'
import NotFound from './pages/NotFound'
import Login from './pages/Login'
import Perfil from './pages/Perfil'
import Favoritos from './pages/Favoritos'
import Carrito from './pages/Carrito'
import RutaProtegida from './components/RutaProtegida'
import ErrorBoundary from './components/ErrorBoundary'
import Checkout from './pages/Checkout'
import { AuthProvider } from './context/AuthContext'
import { TiendaProvider } from './context/TiendaContext'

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
