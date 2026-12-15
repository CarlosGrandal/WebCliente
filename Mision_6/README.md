# MiiWii

Base de una enciclopedia digital dedicada a los videojuegos de Nintendo Wii.
La interfaz está en español y utiliza Next.js 16, App Router y TypeScript.

## Desarrollo local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Comandos

- `npm run dev`: inicia el servidor local.
- `npm run build`: genera la compilación de producción.
- `npm start`: sirve la compilación de producción.
- `npm run lint`: analiza el código con ESLint.

## Estructura

- `app/`: rutas, layouts, estados de carga y endpoints de la API.
- `components/`: piezas visuales compartidas y de catálogo.
- `lib/`: acceso y lógica de los datos de juegos.
- `types/`: tipos TypeScript del dominio.
- `public/images/`: recursos de imagen estáticos del proyecto.

La ruta dinámica `app/juegos/[slug]` está conectada a `lib/games.ts` y muestra
la página 404 hasta que existan fichas. La API ofrece `GET /api/juegos` y
`GET /api/juegos/:slug`.
