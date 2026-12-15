import { notFound } from "next/navigation";
import { GameCover } from "@/components/games/game-cover";
import { GameCard } from "@/components/games/game-card";
import { FavoriteButton } from "@/components/games/favorite-button";
import { getGameBySlug, getGames, getRelatedGames } from "@/lib/games";

export const dynamicParams = false;

export function generateStaticParams() {
  return getGames().map((game) => ({ slug: game.slug }));
}

export default async function GamePage({ params }: PageProps<"/juegos/[slug]">) {
  const { slug } = await params;
  const game = getGameBySlug(slug);

  if (!game) notFound();
  const relatedGames = getRelatedGames(game);

  const date = new Intl.DateTimeFormat("es-ES", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${game.releaseDate}T00:00:00.000Z`));

  return (
    <>
      <article className="game-detail container">
        <div className="game-detail-cover"><GameCover game={game} /></div>
        <div className="game-detail-main">
          <header className="page-heading">
            <p className="eyebrow"><span className="eyebrow-dot" /> Ficha de videojuego</p>
            <h1>{game.title}</h1>
            <p>{game.description}</p>
            <FavoriteButton gameId={game.id} className="favorite-detail" />
          </header>
          <dl className="game-facts">
            <div><dt>Fecha de lanzamiento europea</dt><dd>{date}</dd></div>
            <div><dt>Año de lanzamiento</dt><dd>{game.releaseYear}</dd></div>
            <div><dt>Desarrolladora</dt><dd>{game.developer}</dd></div>
            <div><dt>Distribuidora</dt><dd>{game.publisher}</dd></div>
            <div><dt>Género</dt><dd>{game.genre.join(" · ")}</dd></div>
            <div><dt>Número de jugadores</dt><dd>{game.players ? `${game.players.min}–${game.players.max} en local` : "Sin especificar"}</dd></div>
            <div><dt>Valoración editorial de ejemplo</dt><dd>{game.rating === null ? "Sin valorar" : `${game.rating.toFixed(1)} / 5`}</dd></div>
          </dl>
        </div>
      </article>

      <section className="related-section container" aria-labelledby="related-title">
        <header className="featured-heading">
          <div>
            <span className="section-index">SIGUE EXPLORANDO</span>
            <h2 id="related-title">Videojuegos relacionados</h2>
          </div>
        </header>
        <div className="related-grid">
          {relatedGames.map((related) => <GameCard key={related.id} game={related} />)}
        </div>
      </section>
    </>
  );
}
