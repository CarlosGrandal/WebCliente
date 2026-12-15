import Link from "next/link";
import { GameCover } from "@/components/games/game-cover";
import { FavoriteButton } from "@/components/games/favorite-button";
import type { Game } from "@/types/game";

export function GameCard({ game }: { game: Game }) {
  return (
    <article className="game-card">
      <Link className="game-card-link" href={`/juegos/${game.slug}`}>
        <GameCover game={game} />
        <div className="game-card-content">
          <div className="game-card-meta">
            <span>{game.genre[0]}</span>
            <span>{game.releaseYear}</span>
          </div>
          <h2>{game.title}</h2>
          <p>{game.description}</p>
          <div className="game-card-rating">
            {game.rating === null ? (
              <span>Sin valoración</span>
            ) : (
              <>
                <span className="rating-stars" aria-hidden="true">★</span>
                <span>{game.rating.toFixed(1)} / 5</span>
                <span className="rating-example">Ejemplo editorial</span>
              </>
            )}
          </div>
        </div>
      </Link>
      <FavoriteButton gameId={game.id} className="game-card-favorite" />
    </article>
  );
}
