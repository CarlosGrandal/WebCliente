import type { Metadata } from "next";
import { EmptyCatalog } from "@/components/games/empty-catalog";

export const metadata: Metadata = {
  title: "Catálogo",
  description: "Explora la enciclopedia de videojuegos de Nintendo Wii en MiiWii.",
};

export default function GamesPage() {
  return (
    <section className="page-wrap container" aria-labelledby="games-title">
      <header className="page-heading">
        <p className="eyebrow"><span className="eyebrow-dot" /> Archivo MiiWii</p>
        <h1 id="games-title">Catálogo de juegos</h1>
        <p>Un espacio para conocer los videojuegos que formaron parte de la experiencia Wii.</p>
      </header>
      <EmptyCatalog />
    </section>
  );
}
