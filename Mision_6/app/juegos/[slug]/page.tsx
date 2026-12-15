import { notFound } from "next/navigation";
import { GameCover } from "@/components/games/game-cover";
import { getGameBySlug } from "@/lib/games";

export default async function GamePage({ params }: PageProps<"/juegos/[slug]">) {
  const { slug } = await params;
  const game = getGameBySlug(slug);

  if (!game) notFound();

  const date = new Intl.DateTimeFormat("es-ES", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${game.releaseDate}T00:00:00.000Z`));

  return (
    <article className="game-detail container">
      <div className="game-detail-cover"><GameCover game={game} /></div>
      <div className="game-detail-main">
        <header className="page-heading">
          <p className="eyebrow"><span className="eyebrow-dot" /> Ficha de videojuego</p>
          <h1>{game.title}</h1>
          <p>{game.description}</p>
        </header>
        <dl className="game-facts">
          <div><dt>Lanzamiento en Europa</dt><dd>{date}</dd></div>
          <div><dt>Desarrolladora</dt><dd>{game.developer}</dd></div>
          <div><dt>Distribuidora</dt><dd>{game.publisher}</dd></div>
          <div><dt>Género</dt><dd>{game.genre.join(" · ")}</dd></div>
          <div><dt>Jugadores</dt><dd>{game.players ? `${game.players.min}–${game.players.max} en local` : "Sin especificar"}</dd></div>
          <div><dt>Valoración</dt><dd>{game.rating === null ? "Sin valorar" : `${game.rating.toFixed(1)} / 5 · ejemplo editorial`}</dd></div>
        </dl>
      </div>
    </article>
  );
}
