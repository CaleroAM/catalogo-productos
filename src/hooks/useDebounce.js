import { useEffect, useState } from 'react'

// regresa el valor solo cuando el usuario deja de escribir por `ms` milisegundos
export default function useDebounce(valor, ms = 400) {
  const [retrasado, setRetrasado] = useState(valor)
  useEffect(() => {
    const t = setTimeout(() => setRetrasado(valor), ms)
    return () => clearTimeout(t)
  }, [valor, ms])
  return retrasado
}
