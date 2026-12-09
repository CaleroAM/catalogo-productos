# Acuerdos de trabajo

Aunque el proyecto es individual, sigo una versión sencilla de **Scrum** para organizarme.

## Dinámica

- **Sprints de 1 semana.** Cada sprint corresponde más o menos a una o dos partes del proyecto.
- **Planeación (lunes):** elijo las tareas de la semana del backlog en [`plan.md`](plan.md).
- **Daily personal (5 min):** antes de programar anoto qué hice, qué sigue y si algo me está bloqueando.
- **Revisión (fin de semana):** pruebo lo que hice, lo subo a GitHub y lo entrego en el campus.
- **Dudas:** si me atoro más de un día pregunto al sensei o pido asesoría en el campus.

## Git

- `main` siempre tiene la última versión que funciona.
- Cada parte se trabaja en su rama `parte-N`, que sale de la parte anterior. Al terminarla se une a `main`.
- Commits pequeños y en español que digan qué se hizo, por ejemplo: `Agrega filtro por categoría`.
- No se sube `node_modules`, `.env` ni la carpeta `dist` (para eso está el `.gitignore`).

## Código

- Componentes en PascalCase (`ProductCard.jsx`), hooks empiezan con `use`.
- Antes de subir: `pnpm lint` y `pnpm build` sin errores.
- Las llamadas a la API van en `src/services`, no directo en los componentes.
