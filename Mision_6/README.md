# MiiWii

MiiWii es una enciclopedia digital en español dedicada a los videojuegos de Nintendo Wii. Reúne un catálogo local con portadas de las ediciones europeas, fichas individuales y herramientas para explorar los títulos.

## Objetivos

- Reunir información básica y verificable sobre videojuegos de Wii.
- Facilitar su consulta mediante búsqueda, filtros y fichas individuales.
- Presentar la información con una interfaz responsive inspirada en la identidad visual de Wii.
- Servir como práctica de Next.js 16, App Router, TypeScript, Route Handlers y pruebas automatizadas.

## Tecnologías

- Next.js 16.5.2 con App Router y React 19.
- TypeScript en modo estricto.
- ESLint 10 y `eslint-config-next`.
- Vitest 5, React Testing Library, `user-event` y jsdom.
- CSS propio y portadas alojadas en `public/`; no se usa un servicio externo de imágenes.

No se necesita una base de datos ni variables de entorno para ejecutar el catálogo actual. El catálogo está definido en el código fuente. Las propuestas recibidas por el endpoint POST se guardan temporalmente en memoria del proceso; no son persistentes ni forman parte del catálogo público.

## Características

- Portada con juegos destacados y populares.
- Catálogo con búsqueda por título, filtros por género y año, orden alfabético y por valoración o año.
- Fichas dinámicas con datos editoriales y títulos relacionados.
- Favoritos guardados en `localStorage` del navegador.
- API propia para consultar el catálogo y recibir propuestas de videojuegos.
- Estados de carga, error y página no encontrada.
- Interfaz en español, adaptable a móvil, tablet y escritorio.

Las valoraciones son ejemplos editoriales de MiiWii; no son puntuaciones oficiales. Las fechas indicadas corresponden a la edición europea (PAL) salvo que una ficha indique otra región.

## Estructura

```text
app/
  api/juegos/             Route Handlers del catálogo
  juegos/                 Catálogo, layout y estados de carga/error
    [slug]/               Plantilla dinámica de cada videojuego
  acerca-de/              Página informativa
  layout.tsx              Layout raíz y metadatos
  page.tsx                Página de inicio
  globals.css             Estilos globales y responsive
components/
  games/                  Tarjetas, catálogo, portadas y favoritos
  layout/                 Cabecera y pie compartidos
lib/
  games-data.ts           Catálogo local
  games.ts                Consultas, filtros y ordenación
  game-validation.ts      Validación de propuestas
  game-proposals.ts       Almacenamiento temporal de propuestas
  api-response.ts         Respuestas de error de la API
types/                    Tipos de juegos y respuestas API
tests/
  api/                    Pruebas de Route Handlers
  components/             Pruebas de interfaz y estados
  unit/                   Pruebas de lógica de catálogo
public/covers/            Portadas locales de los videojuegos
public/images/            Recursos gráficos de MiiWii
docs/cover-sources.md     Procedencia documentada de las portadas
```

## Rutas

| Ruta | Uso |
| --- | --- |
| `/` | Inicio, selecciones destacadas y populares |
| `/juegos` | Catálogo interactivo |
| `/juegos/[slug]` | Ficha dinámica, por ejemplo `/juegos/mario-kart-wii` |
| `/acerca-de` | Propósito y tecnologías del proyecto |
| `/acerca` | Redirección de compatibilidad a `/acerca-de` |
| `/api/juegos` | Consulta del catálogo y recepción de propuestas |
| `/api/juegos/[slug]` | Consulta de una ficha por slug |

El layout raíz de `app/layout.tsx` comparte cabecera, navegación, pie de página y el proveedor de favoritos. `app/juegos/layout.tsx` añade el contenedor visual de la sección de juegos. La ruta dinámica `[slug]` usa `generateStaticParams()` para generar las fichas del catálogo durante el build. `dynamicParams = false` devuelve 404 para slugs que no pertenecen al catálogo; la página también llama a `notFound()` si no encuentra el registro esperado.

## Server Components y Client Components

Las páginas, layouts, componentes de contenido, tarjetas y acceso al catálogo son Server Components por defecto. La portada y las fichas reciben sus datos desde el servidor; la página de catálogo pasa su colección inicial al explorador.

Los componentes cliente están limitados a la interacción con estado del navegador:

- `components/games/catalog-explorer.tsx`: búsqueda, filtros, ordenación y petición `fetch('/api/juegos')`.
- `components/games/favorites-provider.tsx`: lectura y escritura de favoritos en `localStorage`, con estado inicial compatible con la hidratación.
- `components/games/favorite-button.tsx`: control interactivo conectado al proveedor.
- `app/error.tsx`, `app/global-error.tsx` y `app/juegos/error.tsx`: límites de error que requieren acciones de reintento.

El proveedor cliente del layout no convierte sus páginas hijas en componentes cliente: las páginas y los datos siguen renderizándose en el servidor.

## API

Los Route Handlers aceptan y devuelven JSON. Los filtros de lista son opcionales.

### `GET /api/juegos`

Devuelve `{ "juegos": [...], "total": n, "notaValoracion": "..." }`. Acepta `genero`, `anio` y `busqueda`; `q` también se admite como alias de `busqueda`.

```bash
curl "http://localhost:3000/api/juegos"
curl "http://localhost:3000/api/juegos?genero=Lucha&anio=2008"
curl "http://localhost:3000/api/juegos?busqueda=mario"
```

Devuelve HTTP 200 incluso cuando los filtros no encuentran resultados; en ese caso `juegos` es una lista vacía.

### `GET /api/juegos/[slug]`

Devuelve `{ "juego": {...} }` con HTTP 200, o un error JSON tipado con HTTP 404 si el slug no existe.

```bash
curl "http://localhost:3000/api/juegos/mario-kart-wii"
curl -i "http://localhost:3000/api/juegos/juego-inventado"
```

### `POST /api/juegos`

Valida una propuesta y devuelve HTTP 201 si se acepta. El JSON requiere `title`, `description`, `releaseDate` (`AAAA-MM-DD`), `releaseRegion`, `developer`, `publisher`, `genre` (lista de géneros admitidos) y `players` (`{ "min": 1, "max": 2 }` o `null`). Devuelve HTTP 400 para JSON inválido, campos incorrectos o títulos duplicados.

```bash
curl -i -X POST "http://localhost:3000/api/juegos" \
  -H "Content-Type: application/json" \
  -d '{"title":"Juego de prueba","description":"Propuesta de ejemplo con información suficiente.","releaseDate":"2010-03-19","releaseRegion":"Europa (PAL)","developer":"Estudio de prueba","publisher":"Editora de prueba","genre":["Aventura"],"players":{"min":1,"max":2}}'
```

La respuesta 201 confirma la recepción temporal, no la publicación del videojuego. `lib/game-proposals.ts` guarda propuestas en memoria del proceso para esta práctica. En Vercel una instancia puede reiniciarse o atender solicitudes en instancias distintas, así que no debe tratarse como almacenamiento duradero. Para conservar propuestas en producción, conecta una base de datos externa (por ejemplo, PostgreSQL mediante una integración de Vercel), crea una tabla de propuestas y configura la cadena de conexión como variable secreta del servidor. El catálogo actual y los favoritos locales no necesitan esa base de datos.

## Instalación y ejecución local

Requisitos: Node.js 20.9 o posterior y npm. Desde la carpeta raíz del proyecto:

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). En PowerShell de Windows también se puede usar `npm.cmd` si la política del sistema bloquea `npm.ps1`.

## Tests y comprobaciones de calidad

```bash
npm test                 # Suite de Vitest una vez
npm run test:watch       # Modo interactivo
npm run test:coverage    # Informe V8 en coverage/
npm run lint             # ESLint
npm run typecheck        # TypeScript sin emitir archivos
npm run build            # Compilación de producción
```

Los tests cubren búsqueda, filtros y ordenación; respuestas GET/POST y sus errores; catálogo, favoritos, hidratación y estados de carga/error. Usan datos locales y no dependen de Internet.

## Preparación y despliegue en Vercel

El proyecto usa la estructura estándar de Next.js y el script `build` habitual. Vercel detecta Next.js automáticamente, instala dependencias desde `package-lock.json` y ejecuta `npm run build`; no necesita `vercel.json` para este caso. Vercel adapta las rutas dinámicas y Route Handlers de Next.js a sus Functions; los handlers usan las API web `Request` y `Response` y el runtime Node.js predeterminado. Las imágenes se sirven desde `public/`, así que no hay dominios remotos que añadir a `images.remotePatterns`.

No hay variables de entorno obligatorias. Si en el futuro se conecta una base de datos, su secreto debe configurarse en Vercel para Production, Preview y/o Development según corresponda; nunca debe llevar el prefijo `NEXT_PUBLIC_`.

Pasos para desplegar cuando se autorice:

1. Inicia sesión en Vercel y elige **Add New → Project**.
2. Conecta el proveedor Git y selecciona el repositorio de MiiWii. No cambies la configuración del repositorio para esta guía.
3. Selecciona la carpeta raíz que contiene `package.json` si Vercel no la detecta automáticamente.
4. Comprueba el preset **Next.js**, el comando de instalación `npm install` y el comando de build `npm run build`.
5. Deja vacías las variables de entorno para el catálogo actual y pulsa **Deploy** solo cuando decidas publicar.
6. Vercel asigna un subdominio `.vercel.app` basado en el nombre del proyecto. Comprueba en el panel si `miiwii.vercel.app` está libre; esos nombres se asignan por orden de solicitud, así que no se puede garantizar su disponibilidad antes de crear el proyecto. Si ya está ocupado, elige otro nombre de proyecto o añade un dominio propio en **Settings → Domains**.

**URL de producción:** pendiente. El proyecto no se ha desplegado. `https://miiwii.vercel.app` es el nombre objetivo, sujeto a disponibilidad en Vercel; su disponibilidad debe confirmarse en el panel al crear el proyecto.

Documentación consultada: [Next.js en Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs), [runtimes de Vercel Functions](https://vercel.com/docs/functions/runtimes), [importar repositorios Git](https://vercel.com/docs/git) y [dominios de Vercel](https://vercel.com/docs/domains/working-with-domains).

## Uso de IA

Se utilizó Codex como agente de programación con instrucciones explícitas para trabajar sobre el proyecto existente, mantener Next.js 16 y App Router, usar TypeScript y Server Components por defecto, no añadir dependencias innecesarias, conservar las funcionalidades, verificar los datos, escribir tests y no realizar commits, push ni despliegues.

Codex participó en la implementación de la estructura de páginas y layouts, el catálogo y sus consultas, la API, los estados de error y carga, las interacciones del catálogo y favoritos, los estilos, las pruebas y esta documentación. La persona autora revisó las decisiones técnicas y el resultado visual durante la supervisión. Entre las decisiones revisadas están el uso de `localStorage` para favoritos, el carácter temporal de las propuestas en memoria, la procedencia de las portadas y la ausencia de persistencia externa.

La comprobación se realiza mediante Vitest, ESLint, TypeScript, compilación de producción y revisión de rutas e imágenes. Como error visual del agente, se habían usado imágenes que parecían fotos del juego físico o de anuncios; la usuaria pidió carátulas de las cajas y después señaló específicamente que *Super Smash Bros. Brawl* seguía mal. Se detectó mediante revisión visual y se reemplazó esa imagen por un escaneo plano de la portada PAL, con su procedencia documentada. En una compilación anterior, la limpieza de `.next` encontró un error `EPERM` asociado a archivos de OneDrive; se comprobó la compilación con una carpeta de salida temporal. Los resultados de la auditoría actual se informan al entregar el proyecto.

Registro para completar con cualquier otro problema real observado durante la supervisión:

- **Problema observado:** [describe el resultado concreto, sin suposiciones].
- **Cómo se detectó:** [revisión visual, test, lint, TypeScript, build u otra comprobación].
- **Corrección aplicada y resultado:** [qué se cambió y cómo se verificó].

## Estado de publicación

El código queda preparado para una conexión posterior a Vercel. No hay URL de producción confirmada ni se ha autorizado un despliegue.
