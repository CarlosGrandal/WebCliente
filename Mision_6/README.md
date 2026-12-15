# MiiWii

Enciclopedia en español de videojuegos de Nintendo Wii, creada con Next.js 16,
App Router y TypeScript.

## Desarrollo local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). En PowerShell de Windows,
si la política bloquea `npm.ps1`, usa `npm.cmd run dev`.

## Scripts

- `npm run dev`: inicia el servidor local.
- `npm run build`: genera la compilación de producción.
- `npm start`: sirve la compilación de producción.
- `npm run lint`: analiza el código con ESLint.
- `npm test`: ejecuta la suite una vez.
- `npm run test:watch`: vuelve a ejecutar los tests al detectar cambios.
- `npm run test:coverage`: genera el informe de cobertura V8 en `coverage/`.
- `npm run typecheck`: comprueba los tipos TypeScript sin emitir archivos.

## Pruebas

Vitest y React Testing Library cubren las consultas y ordenación del catálogo,
los Route Handlers, el buscador, los favoritos en `localStorage`, la hidratación
y los estados de carga y error. Los tests usan el catálogo local y no necesitan
acceso a Internet.

## Interfaz

- `/`: portada editorial con selecciones destacadas y populares.
- `/juegos`: catálogo con búsqueda, filtros por género y año, ordenación y favoritos.
- `/juegos/[slug]`: ficha dinámica con datos del videojuego y títulos relacionados.
- `/acerca-de`: propósito y tecnologías del proyecto. `/acerca` redirige a esta ruta.

Los favoritos se guardan en `localStorage` del navegador. La interfaz conserva una
salida inicial idéntica en servidor e hidratación y lee el almacenamiento después
de la hidratación para evitar diferencias de marcado.

## API

- `GET /api/juegos`: lista los juegos; admite `genero`, `anio` y `busqueda` (o `q`).
- `GET /api/juegos/:slug`: devuelve una ficha o un error 404 tipado.
- `POST /api/juegos`: acepta propuestas pendientes. El JSON requiere `title`,
  `description`, `releaseDate` (`AAAA-MM-DD`), `releaseRegion`, `developer`,
  `publisher`, `genre` (lista de géneros admitidos) y `players` (objeto `{ min,
  max }` o `null`). El servidor deriva el slug y el año.

Las propuestas se guardan en memoria del proceso, separadas del catálogo. No hay
base de datos: pueden perderse al reiniciar el servidor y no se comparten entre
instancias o despliegues. La respuesta 201 confirma la recepción temporal, no la
publicación del videojuego.

## Estructura

- `app/`: rutas, layouts, componentes de estado y Route Handlers.
- `components/`: cabecera, footer, catálogo, fichas y portadas.
- `lib/games-data.ts`: catálogo local; `lib/games.ts` concentra las consultas.
- `lib/game-validation.ts` y `lib/game-proposals.ts`: validación y propuestas.
- `types/`: tipos de juegos y respuestas API.
- `public/covers/`: portadas locales; las propuestas sin portada usan placeholders.
- `docs/cover-sources.md`: páginas de origen de las portadas descargadas.

Las fechas de la colección corresponden a la edición europea (PAL). Las
valoraciones son ejemplos editoriales de MiiWii y no puntuaciones oficiales.
