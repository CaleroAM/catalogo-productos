import { Link, NavLink } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'

const enlaces = [
  { to: '/', texto: 'Inicio' },
  { to: '/catalogo', texto: 'Catálogo' },
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center gap-6 px-4 py-3">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-marca">
          <ShoppingBag size={24} /> Vitrina
        </Link>
        <div className="flex gap-1">
          {enlaces.map((e) => (
            <NavLink
              key={e.to}
              to={e.to}
              end
              className={({ isActive }) =>
                `rounded-lg px-3 py-1.5 text-sm font-medium ${isActive ? 'bg-marca/10 text-marca' : 'text-slate-600 hover:bg-slate-100'}`
              }
            >
              {e.texto}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  )
}
