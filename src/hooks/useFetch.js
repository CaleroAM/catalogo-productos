import { useEffect, useState, useCallback } from 'react'

// hook genérico: recibe una función que regresa una promesa y sus dependencias.
// Guardo junto con la respuesta la "llave" de la petición; si la llave actual
// no coincide con la guardada es que todavía está cargando.
export default function useFetch(fn, deps = []) {
  const [intento, setIntento] = useState(0)
  const llave = JSON.stringify([...deps, intento])
  const [resultado, setResultado] = useState({ llave: null, data: null, error: null })

  useEffect(() => {
    let cancelado = false
    fn()
      .then((data) => !cancelado && setResultado({ llave, data, error: null }))
      .catch((error) => !cancelado && setResultado({ llave, data: null, error }))
    // si cambia la búsqueda antes de que responda, ignoro la respuesta vieja
    return () => {
      cancelado = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [llave])

  // para el botón de "Reintentar"
  const reintentar = useCallback(() => setIntento((n) => n + 1), [])

  const cargando = resultado.llave !== llave
  return {
    data: cargando ? null : resultado.data,
    error: cargando ? null : resultado.error,
    cargando,
    reintentar,
  }
}
