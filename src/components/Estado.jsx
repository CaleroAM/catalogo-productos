import { LoaderCircle, TriangleAlert, PackageSearch, RotateCw, WifiOff } from 'lucide-react'

export function Cargando({ texto = 'Cargando...' }) {
  return (
    <div className="flex items-center justify-center gap-2 py-16 text-slate-500" role="status">
      <LoaderCircle className="animate-spin" size={20} /> {texto}
    </div>
  )
}

// muestra el mensaje del ApiError y, si se puede, un botón para reintentar
export function ErrorMensaje({ error, onReintentar }) {
  const sinConexion = error?.status === 0
  const Icono = sinConexion ? WifiOff : TriangleAlert
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-rose-700" role="alert">
      <Icono size={20} />
      <span className="flex-1">{error?.message || 'Algo salió mal.'}</span>
      {onReintentar && error?.status !== 404 && (
        <button onClick={onReintentar} className="flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-sm font-medium text-rose-700 ring-1 ring-rose-200 hover:bg-rose-100">
          <RotateCw size={14} /> Reintentar
        </button>
      )}
    </div>
  )
}

export function SinResultados({ texto = 'No encontramos productos con esos filtros.' }) {
  return (
    <div className="flex flex-col items-center gap-2 py-16 text-center text-slate-500">
      <PackageSearch size={40} /> {texto}
    </div>
  )
}
