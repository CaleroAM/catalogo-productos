// input con su etiqueta y el mensaje de error de la validación
export default function Campo({ label, error, registro, className = '', ...props }) {
  const id = registro?.name || props.name
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-slate-700">{label}</label>
      <input
        id={id}
        aria-invalid={!!error}
        className={`w-full rounded-xl border px-4 py-2.5 outline-none ${error ? 'border-rose-400 bg-rose-50/50' : 'border-slate-300 focus:border-marca'}`}
        {...registro}
        {...props}
      />
      {error && <p className="mt-1 text-sm text-rose-600">{error.message}</p>}
    </div>
  )
}
