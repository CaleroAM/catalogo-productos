# Despliegue y CI/CD (parte 7)

🔗 **App publicada:** https://catalogo-productos-eta.vercel.app

## Integración continua (CI) con GitHub Actions

El archivo [`.github/workflows/ci.yml`](../.github/workflows/ci.yml) corre en cada push a `main` o a las ramas `parte-*` y en cada pull request:

1. Instala las dependencias con pnpm
2. Corre el lint (`pnpm lint`)
3. Compila el proyecto (`pnpm build`)

Si algo falla, GitHub lo marca con ❌ y no se debería unir a `main`.

## Despliegue continuo (CD) con Vercel

1. Crear una cuenta en [vercel.com](https://vercel.com) entrando con GitHub
2. **Add New → Project** e importar el repositorio `catalogo-productos`
3. Vercel detecta que es un proyecto de Vite. La configuración ya está en [`vercel.json`](../vercel.json):
   - instala con `pnpm install` y compila con `pnpm build`
   - publica la carpeta `dist`
   - `rewrites` manda todas las rutas a `index.html` para que React Router funcione al recargar (por ejemplo en `/catalogo` o `/producto/5`)
4. Variable de entorno opcional: `VITE_API_URL=https://dummyjson.com`
5. Cada push a `main` se publica en producción y cada rama/pull request genera su propia URL de vista previa

También se puede desplegar desde la terminal:

```bash
pnpm dlx vercel login
pnpm dlx vercel --prod
```
