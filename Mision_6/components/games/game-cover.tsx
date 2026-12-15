import Image from "next/image";
import type { Game } from "@/types/game";

export function GameCover({ game }: { game: Game }) {
  if (game.cover) {
    return (
      <div className="game-cover game-cover-image">
        <Image
          src={game.cover}
          alt={`Portada de ${game.title}`}
          fill
          sizes="(max-width: 600px) 44vw, (max-width: 900px) 28vw, 210px"
        />
      </div>
    );
  }

  return (
    <div
      className="game-cover game-cover-placeholder"
      data-genre={game.genre[0]}
      role="img"
      aria-label={`Placeholder de portada para ${game.title}`}
    >
      <span className="placeholder-wii" aria-hidden="true">Wii</span>
      <span className="placeholder-orbit" aria-hidden="true" />
      <span className="placeholder-title">{game.title}</span>
      <span className="placeholder-footer" aria-hidden="true">MiiWii · ARCHIVO</span>
    </div>
  );
}
