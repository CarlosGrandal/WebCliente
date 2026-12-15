import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Acerca de MiiWii",
  description: "Conoce el propósito de MiiWii, una enciclopedia digital de Nintendo Wii.",
};

export default function AboutPage() {
  return (
    <section className="page-wrap container" aria-labelledby="about-title">
      <header className="page-heading">
        <p className="eyebrow"><span className="eyebrow-dot" /> Nuestra idea</p>
        <h1 id="about-title">Acerca de MiiWii</h1>
        <p>Un proyecto hecho para reunir la memoria de una consola que convirtió el movimiento en una nueva forma de jugar.</p>
      </header>
      <div className="about-panel">
        <h2>Una enciclopedia para Wii</h2>
        <div>
          <p>MiiWii nace como un catálogo dedicado exclusivamente a los videojuegos de Nintendo Wii: un lugar sencillo para descubrirlos y recordarlos.</p>
          <p>Esta primera versión establece la estructura del proyecto. Las fichas se incorporarán en una fase posterior.</p>
        </div>
      </div>
    </section>
  );
}
