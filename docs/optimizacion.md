# Optimización (parte 6)

Revisé qué partes de la app se hacían más trabajo del necesario y esto fue lo que cambié:

| Qué | Dónde | Por qué |
|-----|-------|---------|
| `React.lazy` + `Suspense` | `App.jsx`, `MainLayout.jsx` | Cada página se descarga hasta que la visitas. El JS inicial bajó de **134 KB a 90 KB** (gzip) |
| `memo` | `ProductCard.jsx` | Las tarjetas no se vuelven a dibujar si su producto no cambió (por ejemplo al escribir en el buscador) |
| `useMemo` | `TiendaContext.jsx` | Las piezas y el total del carrito se calculan solo cuando cambia el carrito, no en cada render. Los favoritos se guardan en un `Set` para buscarlos rápido |
| `useMemo` en el value de los contextos | `AuthContext.jsx`, `TiendaContext.jsx` | El objeto del contexto solo cambia si cambian sus datos, así los componentes que lo usan no se re-renderizan de más |
| `useCallback` | `AuthContext.jsx`, `Catalog.jsx`, `useFetch.js` | `login`, `logout`, `cambiar` y `reintentar` no se crean de nuevo en cada render |
| `useDebounce` | `Catalog.jsx` | La búsqueda es mientras escribes, pero solo se pide a la API cuando dejas de teclear 400 ms (escribir "laptop" = 1 petición en vez de 6) |
| Caché de peticiones | `services/api.js` | Las respuestas públicas se guardan 5 minutos: si regresas del detalle al catálogo no se vuelve a pedir. Además, si dos componentes piden lo mismo al mismo tiempo se hace una sola petición |
| `loading="lazy"` en imágenes | `ProductCard.jsx` | Las fotos de abajo se cargan hasta que haces scroll |

## Medición

- `pnpm build` antes: un solo archivo de **425 KB** (134 KB gzip)
- `pnpm build` después: archivo principal de **278 KB** (90 KB gzip) y un archivo chiquito por página
- En el catálogo, al volver del detalle de un producto: antes 2 peticiones nuevas, ahora 0
