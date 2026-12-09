import { useEffect } from 'react'

// cambia el título de la pestaña según la página
export default function useTitulo(titulo) {
  useEffect(() => {
    document.title = titulo ? `${titulo} · Vitrina` : 'Vitrina · Catálogo de productos'
  }, [titulo])
}
