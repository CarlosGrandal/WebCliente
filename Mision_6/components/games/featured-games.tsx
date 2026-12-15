import Link from "next/link";
import { getFeaturedGames } from "@/lib/games";
import { GameCard } from "@/components/games/game-card";

export function FeaturedGames() {
  const games = getFeaturedGames();

  return (
    <section className="featured-section container" aria-labelledby="featured-title">
      <header className="featured-heading">
        <div>
          <span className="section-index">SELECCIÓN MIIWII</span>
          <h2 id="featured-title">Un buen lugar para empezar.</h2>
        </div>
        <Link className="text-link" href="/juegos">Ver catálogo completo <span aria-hidden="true">→</span></Link>
      </header>
      <div className="featured-grid">
        {games.map((game) => <GameCard key={game.id} game={game} />)}
      </div>
    </section>
  );
}
