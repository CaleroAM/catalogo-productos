import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { LogIn } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { login, usuario } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const destino = location.state?.desde || '/perfil'
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)

  if (usuario) return <Navigate to={destino} replace />

  const enviar = async (e) => {
    e.preventDefault()
    if (!form.username || !form.password) return setError('Escribe tu usuario y contraseña')
    setEnviando(true)
    setError('')
    try {
      await login(form.username.trim(), form.password)
      navigate(destino, { replace: true })
    } catch {
      setError('Usuario o contraseña incorrectos')
    } finally {
      setEnviando(false)
    }
  }

  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  return (
    <section className="mx-auto max-w-sm">
      <h1 className="text-3xl font-bold">Inicia sesión</h1>
      {location.state?.desde && (
        <p className="mt-2 rounded-lg bg-amber-50 p-3 text-sm text-amber-700">Necesitas iniciar sesión para ver esa página.</p>
      )}
      <form onSubmit={enviar} className="mt-6 flex flex-col gap-3">
        <input name="username" value={form.username} onChange={cambiar} placeholder="Usuario" autoComplete="username" className="rounded-xl border border-slate-300 px-4 py-2.5 outline-none focus:border-marca" />
        <input name="password" type="password" value={form.password} onChange={cambiar} placeholder="Contraseña" autoComplete="current-password" className="rounded-xl border border-slate-300 px-4 py-2.5 outline-none focus:border-marca" />
        {error && <p className="text-sm text-rose-600">{error}</p>}
        <button disabled={enviando} className="flex items-center justify-center gap-2 rounded-xl bg-marca py-2.5 font-semibold text-white hover:bg-marca-oscuro disabled:opacity-50">
          <LogIn size={18} /> {enviando ? 'Entrando...' : 'Entrar'}
        </button>
      </form>
      <p className="mt-6 rounded-lg bg-slate-100 p-3 text-sm text-slate-600">
        Para probar usa un usuario de prueba de DummyJSON: <b>emilys</b> / <b>emilyspass</b>
      </p>
    </section>
  )
}
