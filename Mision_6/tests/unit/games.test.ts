import { describe, expect, it } from "vitest";
import { getFeaturedGames, getGameBySlug, getGames, getPopularGames, getRelatedGames, sortGames } from "@/lib/games";

describe("catálogo de videojuegos", () => {
  it("encuentra un videojuego real por slug y devuelve undefined si no existe", () => {
    expect(getGameBySlug("mario-kart-wii")?.title).toBe("Mario Kart Wii");
    expect(getGameBySlug("juego-inventado")).toBeUndefined();
  });

  it("filtra por género y normaliza acentos y mayúsculas", () => {
    const results = getGames({ genre: "PLATAFORMAS" });

    expect(results.length).toBeGreaterThan(0);
    expect(results.every((game) => game.genre.includes("Plataformas"))).toBe(true);
  });

  it("filtra por año exacto sin incluir otros lanzamientos", () => {
    const results = getGames({ year: 2009 });

    expect(results.length).toBeGreaterThan(0);
    expect(results.map((game) => game.title)).toContain("Wii Sports Resort");
    expect(results.every((game) => game.releaseYear === 2009)).toBe(true);
  });

  it("ordena por título, valoración y año en la dirección solicitada", () => {
    const catalog = getGames();
    const alphabetical = sortGames(catalog, "title");
    const byRating = sortGames(catalog, "rating");
    const newest = sortGames(catalog, "newest");
    const oldest = sortGames(catalog, "oldest");

    expect(alphabetical[0]?.title).toBe("Animal Crossing: Let's Go to the City");
    expect(alphabetical.at(-1)?.title).toBe("Xenoblade Chronicles");
    expect(byRating[0]?.title).toBe("Super Mario Galaxy");
    expect(byRating[0]!.rating).toBeGreaterThanOrEqual(byRating[1]!.rating!);
    expect(newest[0]?.releaseYear).toBe(2011);
    expect(oldest[0]?.releaseYear).toBe(2006);
  });

  it("maneja búsquedas vacías y filtros que no tienen coincidencias", () => {
    expect(getGames({ search: "   " })).toHaveLength(20);
    expect(getGames({ genre: "Género desconocido" })).toEqual([]);
    expect(getGames({ year: Number.NaN })).toEqual([]);
    expect(getGames({ search: "título inexistente" })).toEqual([]);
  });

  it("no muta el catálogo original al ordenar", () => {
    const catalog = getGames();
    const firstTitle = catalog[0]?.title;

    sortGames(catalog, "title");

    expect(catalog[0]?.title).toBe(firstTitle);
  });

  it("devuelve destacados, populares y relacionados sin repetir la ficha actual", () => {
    const galaxy = getGameBySlug("super-mario-galaxy")!;
    const related = getRelatedGames(galaxy);

    expect(getFeaturedGames().some((game) => game.featured)).toBe(true);
    expect(getPopularGames().map((game) => game.slug)).toContain("mario-kart-wii");
    expect(related).toHaveLength(3);
    expect(related.some((game) => game.id === galaxy.id)).toBe(false);
    expect(related.every((game) => game.genre.some((genre) => galaxy.genre.includes(genre)))).toBe(true);
  });
});
