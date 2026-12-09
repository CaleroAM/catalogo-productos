import { Link, NavLink, useNavigate } from 'react-router-dom'
import { ShoppingBag, ShoppingCart, Heart, LogOut, User } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useTienda } from '../context/TiendaContext'

const enlaces = [
  { to: '/', texto: 'Inicio' },
  { to: '/catalogo', texto: 'Catálogo' },
]

const claseLink = ({ isActive }) =>
  `rounded-lg px-3 py-1.5 text-sm font-medium ${isActive ? 'bg-marca/10 text-marca' : 'text-slate-600 hover:bg-slate-100'}`

export default function Navbar() {
  const { usuario, logout } = useAuth()
  const { piezas, favoritos } = useTienda()
  const navigate = useNavigate()

  const salir = () => {
    logout()
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-3 sm:gap-4">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-marca">
          <ShoppingBag size={24} /> Vitrina
        </Link>
        <div className="flex gap-1">
          {enlaces.map((e) => (
            <NavLink key={e.to} to={e.to} end className={(estado) => `${claseLink(estado)} ${e.to === '/' ? 'hidden sm:block' : ''}`}>
              {e.texto}
            </NavLink>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-1">
          <NavLink to="/favoritos" className={claseLink} aria-label="Favoritos">
            <span className="flex items-center gap-1"><Heart size={18} />{usuario && favoritos.length > 0 && favoritos.length}</span>
          </NavLink>
          <NavLink to="/carrito" className={claseLink} aria-label="Carrito">
            <span className="flex items-center gap-1"><ShoppingCart size={18} />{usuario && piezas > 0 && piezas}</span>
          </NavLink>
          {usuario ? (
            <>
              <NavLink to="/perfil" className={claseLink}>
                <span className="flex items-center gap-2">
                  <img src={usuario.image} alt="" className="h-6 w-6 rounded-full bg-slate-100" />
                  <span className="hidden sm:inline">{usuario.firstName}</span>
                </span>
              </NavLink>
              <button onClick={salir} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100" aria-label="Cerrar sesión" title="Cerrar sesión">
                <LogOut size={18} />
              </button>
            </>
          ) : (
            <NavLink to="/login" className={claseLink}>
              <span className="flex items-center gap-1"><User size={18} /> Entrar</span>
            </NavLink>
          )}
        </div>
      </nav>
    </header>
  )
}
