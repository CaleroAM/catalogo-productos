# Vitrina 🛍️ — Catálogo Interactivo de Productos

Proyecto final del Course Frontend de DEV.F.

**Vitrina** es un catálogo de productos en línea donde puedes explorar productos por categoría, buscarlos, ver su detalle y guardar tus favoritos y un carrito cuando inicias sesión.

## ¿Qué va a tener?

- 🏠 Página de inicio con productos destacados
- 🔎 Catálogo con búsqueda, filtro por categoría y ordenar por precio o calificación
- 📄 Detalle de cada producto (fotos, descripción, reseñas, stock)
- 🔐 Inicio de sesión y rutas protegidas (perfil, favoritos y carrito)
- ✅ Formularios validados con Zod y mensajes de error claros
- 🚀 Desplegado en Vercel

## Tecnologías

- React + Vite
- React Router
- Tailwind CSS
- Zod
- [DummyJSON](https://dummyjson.com/) como backend (API gratuita con productos y login de prueba)
- pnpm como gestor de paquetes

## Avance por partes

Cada entrega del proyecto vive en su propia rama:

| Parte | Rama | Qué se hizo |
|-------|------|-------------|
| 1 | `parte-1` | Definición del proyecto, acuerdos de trabajo y repo |
| 2 | `parte-2` | Proyecto con Vite, Tailwind y React Router; estructura de carpetas y layout |
| 3 | `parte-3` | Conexión con el backend (DummyJSON): catálogo con búsqueda, categorías, orden, paginación y detalle |
| 4 | `parte-4` | Inicio de sesión y rutas protegidas (perfil, favoritos y carrito) validadas también en el backend |
| 5 | `parte-5` | — |
| 6 | `parte-6` | — |
| 7 | `parte-7` | — |
| 8 | `parte-8` | — |

## Estructura

```
src/
├── components/   piezas reutilizables (Navbar, Footer, tarjetas...)
├── layouts/      estructura que comparten las páginas
├── pages/        una por ruta (Home, Catalog, NotFound...)
├── services/     llamadas a la API
├── hooks/        custom hooks
├── context/      estado global (sesión, carrito...)
└── utils/        funciones de ayuda
```

## Backend

Uso **[DummyJSON](https://dummyjson.com/)** como backend: es una API REST gratuita con productos, categorías y usuarios de prueba.

- Todas las llamadas están en `src/services/` (`api.js` es el cliente base y `productos.js` tiene los endpoints)
- La URL del backend se configura con la variable `VITE_API_URL` (ver `.env.example`)
- El hook `useFetch` maneja el estado de carga y errores, y descarta respuestas viejas si cambias de filtro rápido
- Los filtros del catálogo se guardan en la URL (`/catalogo?categoria=laptops&orden=price-asc`)

| Endpoint | Para qué |
|----------|----------|
| `GET /products` | Lista con paginación y orden |
| `GET /products/search?q=` | Búsqueda |
| `GET /products/category/:slug` | Por categoría |
| `GET /products/categories` | Lista de categorías |
| `GET /products/:id` | Detalle |

## Rutas protegidas

| Ruta | Pública |
|------|---------|
| `/`, `/catalogo`, `/producto/:id`, `/login` | ✅ |
| `/perfil`, `/favoritos`, `/carrito` | 🔐 solo con sesión |

- **Frontend:** `RutaProtegida` envuelve las rutas privadas. Si no hay sesión te manda a `/login` y después de entrar te regresa a donde ibas
- **Backend:** el login (`POST /auth/login`) regresa un token JWT. Al abrir la app se valida con `GET /auth/me`; si ya expiró se renueva con el `refreshToken` y si no sirve se cierra la sesión. Los pedidos del perfil vienen de `GET /auth/carts/user/:id`, que sin token responde 401
- La sesión vive en `AuthContext` y los favoritos/carrito de cada usuario en `TiendaContext`
- Usuario de prueba de DummyJSON: `emilys` / `emilyspass`

## Cómo correrlo

```bash
pnpm install
pnpm dev
```

## Forma de trabajo

Este proyecto lo trabajo de forma **individual**. Los acuerdos están en [`docs/acuerdos.md`](docs/acuerdos.md) y la planeación en [`docs/plan.md`](docs/plan.md).
