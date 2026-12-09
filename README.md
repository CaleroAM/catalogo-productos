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
| 3 | `parte-3` | — |
| 4 | `parte-4` | — |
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

## Cómo correrlo

```bash
pnpm install
pnpm dev
```

## Forma de trabajo

Este proyecto lo trabajo de forma **individual**. Los acuerdos están en [`docs/acuerdos.md`](docs/acuerdos.md) y la planeación en [`docs/plan.md`](docs/plan.md).
