import { games } from "@/lib/games-data";
import { normalizeSearchText } from "@/lib/utils";
import type { Game } from "@/types/game";

export interface GameFilters {
  genre?: string;
  year?: number;
  search?: string;
}

export function getGames(filters: GameFilters = {}): Game[] {
  const genre = filters.genre ? normalizeSearchText(filters.genre) : "";
  const search = filters.search ? normalizeSearchText(filters.search) : "";

  return games.filter((game) => {
    const matchesGenre =
      !genre || game.genre.some((item) => normalizeSearchText(item) === genre);
    const matchesYear = filters.year === undefined || game.releaseYear === filters.year;
    const matchesSearch = !search || normalizeSearchText(game.title).includes(search);

    return matchesGenre && matchesYear && matchesSearch;
  });
}

export function getGameBySlug(slug: string): Game | undefined {
  return games.find((game) => game.slug === slug);
}

export function getFeaturedGames(): Game[] {
  return games.filter((game) => game.featured);
}

export function getPopularGames(): Game[] {
  const popularSlugs = [
    "wii-sports",
    "mario-kart-wii",
    "new-super-mario-bros-wii",
    "super-smash-bros-brawl",
    "super-mario-galaxy",
  ];
  return popularSlugs
    .map((slug) => getGameBySlug(slug))
    .filter((game): game is Game => game !== undefined);
}

export function getRelatedGames(game: Game, limit = 3): Game[] {
  const related = games.filter((candidate) =>
    candidate.id !== game.id && candidate.genre.some((genre) => game.genre.includes(genre)),
  );
  const fallback = games.filter((candidate) => candidate.id !== game.id && !related.includes(candidate));
  return [...related, ...fallback].slice(0, limit);
}
