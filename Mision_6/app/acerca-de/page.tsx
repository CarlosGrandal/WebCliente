import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Acerca de MiiWii",
  description: "Conoce el objetivo, el catálogo y las tecnologías de MiiWii.",
};

export default function AboutPage() {
  return (
    <section className="page-wrap container" aria-labelledby="about-title">
      <header className="page-heading">
        <p className="eyebrow"><span className="eyebrow-dot" /> Nuestra idea</p>
        <h1 id="about-title">Acerca de MiiWii</h1>
        <p>Un archivo digital para descubrir y recordar los videojuegos que dieron forma a Nintendo Wii.</p>
      </header>

      <div className="about-grid">
        <article className="about-panel">
          <span className="about-number">01</span>
          <h2>Una enciclopedia para Wii</h2>
          <p>MiiWii reúne información de videojuegos publicados para Nintendo Wii en una experiencia clara, visual y en español.</p>
        </article>
        <article className="about-panel">
          <span className="about-number">02</span>
          <h2>Un catálogo dedicado</h2>
          <p>Recoge títulos de distintos géneros, con datos de lanzamiento europeo, desarrolladoras, distribuidoras y número de jugadores cuando se conoce.</p>
        </article>
        <article className="about-panel">
          <span className="about-number">03</span>
          <h2>Construida con tecnologías web</h2>
          <p>La aplicación utiliza Next.js 16 con App Router, React, TypeScript y una API propia de Route Handlers.</p>
        </article>
      </div>
      <p className="about-disclaimer">Las valoraciones que aparecen en las fichas son ejemplos editoriales de MiiWii y no representan puntuaciones oficiales.</p>
    </section>
  );
}
