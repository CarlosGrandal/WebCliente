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
