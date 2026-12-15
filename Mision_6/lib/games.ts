import type { Game } from "@/types/game";

const games: readonly Game[] = [];

export function getGames(): readonly Game[] {
  return games;
}

export function getGameBySlug(slug: string): Game | undefined {
  return games.find((game) => game.slug === slug);
}
