import type { Metadata } from "next";
import { CatalogExplorer } from "@/components/games/catalog-explorer";
import { getGames } from "@/lib/games";

export const metadata: Metadata = {
  title: "Catálogo",
  description: "Explora la enciclopedia de videojuegos de Nintendo Wii en MiiWii.",
};

export default function GamesPage() {
  const games = getGames();

  return (
    <section className="page-wrap container" aria-labelledby="games-title">
      <header className="page-heading">
        <p className="eyebrow"><span className="eyebrow-dot" /> Archivo MiiWii</p>
        <h1 id="games-title">Catálogo de juegos</h1>
        <p>Un espacio para conocer los videojuegos que formaron parte de la experiencia Wii.</p>
      </header>
      <CatalogExplorer initialGames={games} />
    </section>
  );
}
