import useTitulo from '../hooks/useTitulo'
import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { LogIn } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { loginSchema } from '../schemas/formularios'
import Campo from '../components/Campo'

export default function Login() {
  useTitulo('Iniciar sesión')
  const { login, usuario } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const destino = location.state?.desde || '/perfil'
  const [errorServidor, setErrorServidor] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(loginSchema), mode: 'onTouched' })

  if (usuario) return <Navigate to={destino} replace />

  const enviar = async ({ username, password }) => {
    setErrorServidor('')
    try {
      await login(username, password)
      navigate(destino, { replace: true })
    } catch (err) {
      // el ApiError ya trae un mensaje entendible
      setErrorServidor(err.status === 400 || err.status === 401 ? 'Usuario o contraseña incorrectos.' : err.message)
    }
  }

  return (
    <section className="mx-auto max-w-sm">
      <h1 className="text-3xl font-bold">Inicia sesión</h1>
      {location.state?.desde && (
        <p className="mt-2 rounded-lg bg-amber-50 p-3 text-sm text-amber-700">Necesitas iniciar sesión para ver esa página.</p>
      )}
      <form onSubmit={handleSubmit(enviar)} noValidate className="mt-6 flex flex-col gap-4">
        <Campo label="Usuario" registro={register('username')} error={errors.username} autoComplete="username" />
        <Campo label="Contraseña" type="password" registro={register('password')} error={errors.password} autoComplete="current-password" />
        {errorServidor && <p className="rounded-lg bg-rose-50 p-3 text-sm text-rose-700" role="alert">{errorServidor}</p>}
        <button disabled={isSubmitting} className="flex items-center justify-center gap-2 rounded-xl bg-marca py-2.5 font-semibold text-white hover:bg-marca-oscuro disabled:opacity-50">
          <LogIn size={18} /> {isSubmitting ? 'Entrando...' : 'Entrar'}
        </button>
      </form>
      <p className="mt-6 rounded-lg bg-slate-100 p-3 text-sm text-slate-600">
        Para probar usa un usuario de prueba de DummyJSON: <b>emilys</b> / <b>emilyspass</b>
      </p>
    </section>
  )
}
