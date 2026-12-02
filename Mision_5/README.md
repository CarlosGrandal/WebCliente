# Los Chavales FC

Web de presentación para el equipo Los Chavales FC. La identidad usa el escudo facilitado para el proyecto y una estética de fútbol inspirada en BLUE LOCK. La plantilla presenta personajes de la segunda temporada como alineación temática.

## Tecnologías

- React 19 y JavaScript.
- Vite 7.
- Tailwind CSS 4 mediante el plugin de Vite y configuración CSS-first.
- Escudo del club en PNG y escudo del Barça para identificar al rival.

## Requisitos e instalación

Requiere Node.js 20.19+ o 22.12+ y npm.

```bash
npm install
npm run dev
```

Abre la URL local que muestra Vite, normalmente `http://localhost:5173/`.

## Producción

```bash
npm run build
npm run preview
```

La compilación se genera en `dist/`.

## Estructura

```text
src/
  components/
    Crest.jsx          Escudo del club
    Navbar.jsx         Navegación, tema y menú móvil
  data/
    clubData.js        Partido, jugadores, galería y estadísticas
  App.jsx              Secciones de la página y estado del tema
  main.jsx             Entrada React
  styles.css           Tailwind v4, tokens, animaciones y estilos
public/images/
  los-chavales-crest.png
```

## Contenido del equipo

- Próximo partido: Barça, domingo 6 de diciembre de 2026 a las 21:00. El lugar está pendiente de confirmar.
- Balance: 7 partidos jugados, 1 victoria, 6 derrotas y 5 goles.
- La plantilla de fútbol 7 está representada por Rin Itoshi, Meguru Bachira, Yoichi Isagi, Seishiro Nagi, Hyoma Chigiri, Reo Mikage y Gin Gagamaru.
- Los datos editables se encuentran en `src/data/clubData.js`.

## Identidad, imágenes y atribución

Tailwind se importa con `@import "tailwindcss"`; los tokens de color, tipografía y animación están en `@theme`. El azul oscuro y el blanco del club dominan; el dorado se conserva como acento. El escudo usado en Navbar y secciones está en `public/images/los-chavales-crest.png`. La portada muestra una versión ampliada y desenfocada de ese mismo escudo.

El arte oficial de BLUE LOCK se enlaza desde la [web oficial de la serie](https://tv.bluelock-pr.com/tv2nd/). La foto grupal de la sección del equipo es una captura de la temporada 2, episodio 6, publicada en [But Why Tho?](https://butwhytho.net/2024/11/blue-lock-season-2-episode-6-review/). Las escenas de acción de la formación se cargan desde ABEMA, FandomWire, IDN Times, Anime Natalie, SoapCentral y la cuenta oficial BLUE LOCK EN en X. El escudo del Barça se enlaza desde [Wikinews](https://en.wikinews.org/wiki/File:FC_Barcelona_(crest).svg). Estos recursos externos requieren conexión a Internet. BLUE LOCK, el Barça y sus marcas pertenecen a sus titulares; la página es de afición y no implica afiliación. Revisa licencias y permisos antes de publicar.

## Modo claro y oscuro

El botón de la barra alterna entre temas. La preferencia queda guardada en `localStorage` con la clave `lcfc-theme` y se conserva al recargar.

## Responsive y movimiento

El diseño parte de móvil. Navbar, partido, formación de fútbol 7 y galería cambian de distribución con los breakpoints de Tailwind. La entrada del hero muestra primero un balón animado y después el contenido. Las animaciones se reducen cuando el sistema tiene activa la opción `prefers-reduced-motion`.

## Comprobaciones y uso de IA

`npm run build` valida la compilación. No hay linter ni suite de pruebas configurados. Se utilizó inteligencia artificial como herramienta de apoyo para diseñar y desarrollar la interfaz y documentar el proyecto.
