import { LoaderCircle, TriangleAlert, PackageSearch } from 'lucide-react'

export function Cargando({ texto = 'Cargando...' }) {
  return (
    <div className="flex items-center justify-center gap-2 py-16 text-slate-500">
      <LoaderCircle className="animate-spin" size={20} /> {texto}
    </div>
  )
}

export function ErrorMensaje({ error }) {
  return (
    <div className="flex items-center gap-2 rounded-xl bg-rose-50 p-4 text-rose-700">
      <TriangleAlert size={20} /> No se pudo cargar la información. {error?.message}
    </div>
  )
}

export function SinResultados({ texto = 'No encontramos productos con esos filtros.' }) {
  return (
    <div className="flex flex-col items-center gap-2 py-16 text-slate-500">
      <PackageSearch size={40} /> {texto}
    </div>
  )
}
