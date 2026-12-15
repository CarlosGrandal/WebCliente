import Link from "next/link";
import { getPopularGames } from "@/lib/games";
import { GameCard } from "@/components/games/game-card";

export function PopularGames() {
  const games = getPopularGames();

  return (
    <section className="popular-section" aria-labelledby="popular-title">
      <div className="container">
        <header className="featured-heading">
          <div>
            <span className="section-index">CLÁSICOS DE WII</span>
            <h2 id="popular-title">Juegos populares</h2>
          </div>
          <Link className="text-link" href="/juegos">Descubre todos <span aria-hidden="true">→</span></Link>
        </header>
        <div className="popular-grid">
          {games.map((game) => <GameCard key={game.id} game={game} />)}
        </div>
        <p className="popular-note">Una selección editorial de títulos conocidos de la consola.</p>
      </div>
    </section>
  );
}
