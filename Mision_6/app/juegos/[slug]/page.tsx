import { notFound } from "next/navigation";
import { getGameBySlug } from "@/lib/games";

export default async function GamePage({ params }: PageProps<"/juegos/[slug]">) {
  const { slug } = await params;
  const game = getGameBySlug(slug);

  if (!game) notFound();

  return (
    <article className="page-wrap container">
      <header className="page-heading">
        <p className="eyebrow"><span className="eyebrow-dot" /> Ficha de videojuego</p>
        <h1>{game.title}</h1>
        <p>{game.description}</p>
      </header>
    </article>
  );
}
