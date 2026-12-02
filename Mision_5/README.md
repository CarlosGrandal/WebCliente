# Los Chavales FC

Web de presentación para el equipo Los Chavales FC. La identidad usa el escudo facilitado para el proyecto y una estética de fútbol inspirada en BLUE LOCK. La plantilla presenta personajes de la segunda temporada como alineación temática.

## Tecnologías

- React 19 y JavaScript.
- Vite 7.
- Tailwind CSS 4 mediante el plugin de Vite y configuración CSS-first.
- Escudo del club en PNG y un identificador gráfico original para el rival.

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
- La plantilla está representada por Yoichi Isagi, Rin Itoshi, Seishiro Nagi, Meguru Bachira, Hyoma Chigiri y Gin Gagamaru.
- Los datos editables se encuentran en `src/data/clubData.js`.

## Identidad, imágenes y atribución

Tailwind se importa con `@import "tailwindcss"`; los tokens de color, tipografía y animación están en `@theme`. El azul oscuro y el blanco del club dominan; el dorado se conserva como acento. El escudo usado en Navbar y secciones está en `public/images/los-chavales-crest.png`.

El arte de temporada 2 y los retratos de personajes se cargan desde la [web oficial de BLUE LOCK](https://tv.bluelock-pr.com/tv2nd/), por lo que requieren conexión a Internet. © Muneyuki Kaneshiro, Yusuke Nomura, Kodansha / BLUE LOCK Production Committee. Es una página de afición; Los Chavales FC no se presenta como afiliado a BLUE LOCK. Sustituye estos recursos por imágenes propias o con licencia antes de publicar la web.

## Modo claro y oscuro

El botón de la barra alterna entre temas. La preferencia queda guardada en `localStorage` con la clave `lcfc-theme` y se conserva al recargar.

## Responsive y movimiento

El diseño parte de móvil. Navbar, partido, tarjetas y galería cambian de distribución con los breakpoints de Tailwind. La entrada del hero muestra primero un balón animado y después el contenido. Las animaciones se reducen cuando el sistema tiene activa la opción `prefers-reduced-motion`.

## Comprobaciones y uso de IA

`npm run build` valida la compilación. No hay linter ni suite de pruebas configurados. Se utilizó inteligencia artificial como herramienta de apoyo para diseñar y desarrollar la interfaz y documentar el proyecto.
