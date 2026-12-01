# Los Chavales FC

Landing page de presentación para Los Chavales FC, un equipo de fútbol de barrio. Incluye la identidad visual del club, historia, plantilla, próximo partido, estadísticas, galería y datos de contacto. Los nombres, cifras, partido y perfiles que aparecen son de demostración y se pueden sustituir en los archivos de datos.

## Tecnologías

- React 19 y JavaScript.
- Vite 7.
- Tailwind CSS 4 mediante el plugin oficial de Vite y configuración CSS-first.
- Escudo original en SVG; no se necesitan librerías de iconos.

## Requisitos previos

- Node.js 20.19+ o 22.12+ (compatible con Vite 7).
- npm.

## Instalación y ejecución

```bash
npm install
npm run dev
```

Vite muestra la dirección local en la terminal, normalmente `http://localhost:5173`.

## Producción

```bash
npm run build
npm run preview
```

La compilación se genera en `dist/` y se puede revisar con el servidor de vista previa de Vite.

## Estructura

```text
src/
  components/
    Crest.jsx          Escudo SVG reutilizable
    Navbar.jsx         Navegación, tema y menú móvil
  data/
    clubData.js        Enlaces, partido, jugadores, galería y estadísticas
  App.jsx              Secciones de la página y estado del tema
  main.jsx             Entrada React
  styles.css           Tailwind v4, tokens, animación y estilos auxiliares
index.html
vite.config.js
```

## Sistema de diseño

Tailwind CSS v4 se carga mediante `@import "tailwindcss"` en `src/styles.css`; los colores, tipografías y animación `fade-in` se registran en `@theme`. La variante `dark` responde a la clase `.dark` del documento. Azul oscuro `#102A43` y blanco dominan la interfaz; azul secundario `#173F5F`, grises y dorado `#C9A44C` completan la paleta. La mayoría de la composición usa utilidades Tailwind; el CSS auxiliar concentra estilos de controles, estados, movimiento reducido y detalles gráficos.

## Modo claro y oscuro

El botón de la barra alterna el tema al instante. La preferencia se guarda en `localStorage` con la clave `lcfc-theme` y se restaura al abrir o recargar la página. Los fondos, textos y tarjetas cambian con utilidades `dark:`. Si el navegador bloquea almacenamiento, la página sigue permitiendo alternar el tema durante la sesión.

## Responsive

El diseño parte de móvil, con menú hamburguesa y botones de ancho completo cuando hace falta. Grid y breakpoints adaptan plantilla, galería y secciones a pantallas mayores. Resoluciones objetivo de la práctica: 360 px, 768 px y 1280 px. El navegador integrado no estuvo disponible durante esta revisión, así que las resoluciones aún requieren inspección visual manual.

## Contenido demostrativo

Los datos editables están centralizados en `src/data/clubData.js`. Sustituye la fecha, rival, lugar, jugadores, imágenes, cifras e información de contacto por contenido confirmado. El correo usa el dominio reservado `.example`; los enlaces sociales apuntan a páginas generales de ejemplo, no a cuentas del club.

Las fotografías de muestra se cargan desde Unsplash y requieren conexión. Cambia las URLs de `imageUrl` o sirve fotografías autorizadas desde `public/` para una entrega sin dependencia externa.

## Comprobaciones

- Tailwind CSS v4 usa configuración CSS-first y `@theme`; no existe `tailwind.config.js`.
- `npm run build` completó correctamente.
- No se añadió linter ni una suite de pruebas, porque el proyecto no tenía configuración previa.
- La revisión visual debe completarse con el sitio ejecutándose en navegador a 360, 768 y 1280 px, en ambos temas.

## Uso de inteligencia artificial

Se utilizó inteligencia artificial como herramienta de apoyo para estructurar y desarrollar la interfaz, el sistema visual, los componentes y esta documentación. Las imágenes y los datos identificados como demostrativos no representan necesariamente al club ni a sus integrantes. El equipo debe revisar y reemplazar el contenido antes de publicar la web.
