import { GameCover } from "@/components/games/game-cover";
import { getGameBySlug } from "@/lib/games";
import type { Game } from "@/types/game";

const showcase = [
  { slug: "wii-sports", position: "hero-cover-left" },
  { slug: "mario-kart-wii", position: "hero-cover-center" },
  { slug: "super-mario-galaxy", position: "hero-cover-right" },
] as const;

export function HomeCoverShowcase() {
  const covers = showcase
    .map((item) => ({ ...item, game: getGameBySlug(item.slug) }))
    .filter((item): item is typeof item & { game: Game } => Boolean(item.game?.cover));

  return (
    <div className="hero-art" role="group" aria-label="Portadas frontales de Wii: Wii Sports, Mario Kart Wii y Super Mario Galaxy">
      <div className="hero-cover-glow" aria-hidden="true" />
      <div className="hero-cover-stack">
        {covers.map(({ game, position }) => (
          <div className={`hero-cover ${position}`} key={game.id}>
            <GameCover game={game} />
          </div>
        ))}
      </div>
      <div className="hero-art-stamp" aria-hidden="true">Arte original · Edición PAL</div>
      <div className="hero-caption"><span className="caption-dot" />Portadas de videojuegos reales</div>
    </div>
  );
}
