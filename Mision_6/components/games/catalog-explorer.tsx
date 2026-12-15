"use client";

import { useEffect, useMemo, useState } from "react";
import { GAME_GENRES } from "@/types/game";
import type { Game } from "@/types/game";
import type { GamesApiResponse } from "@/types/api";
import { normalizeSearchText } from "@/lib/utils";
import { GameCard } from "@/components/games/game-card";

export function CatalogExplorer({ initialGames }: { initialGames: Game[] }) {
  const [games, setGames] = useState(initialGames);
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");
  const [year, setYear] = useState("");
  const [sortBy, setSortBy] = useState<"title" | "rating" | "newest" | "oldest">("title");
  const [requestState, setRequestState] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    let active = true;

    async function refreshCatalog() {
      try {
        const response = await fetch("/api/juegos", { cache: "no-store" });
        if (!response.ok) throw new Error("catalog-request-failed");

        const payload = (await response.json()) as GamesApiResponse;
        if (active) {
          setGames(payload.juegos);
          setRequestState("ready");
        }
      } catch {
        if (active) setRequestState("error");
      }
    }

    void refreshCatalog();
    return () => {
      active = false;
    };
  }, []);

  const filteredGames = useMemo(() => {
    const normalizedSearch = normalizeSearchText(search);
    const result = games.filter((game) => {
      const matchesTitle = normalizeSearchText(game.title).includes(normalizedSearch);
      const matchesGenre = !genre || game.genre.includes(genre as (typeof GAME_GENRES)[number]);
      const matchesYear = !year || game.releaseYear === Number(year);
      return matchesTitle && matchesGenre && matchesYear;
    });

    return result.sort((first, second) => {
      if (sortBy === "rating") return (second.rating ?? -1) - (first.rating ?? -1) || first.title.localeCompare(second.title, "es");
      if (sortBy === "newest") return second.releaseYear - first.releaseYear || first.title.localeCompare(second.title, "es");
      if (sortBy === "oldest") return first.releaseYear - second.releaseYear || first.title.localeCompare(second.title, "es");
      return first.title.localeCompare(second.title, "es", { sensitivity: "base" });
    });
  }, [games, search, genre, year, sortBy]);

  const years = useMemo(
    () => [...new Set(games.map((game) => game.releaseYear))].sort((first, second) => second - first),
    [games],
  );

  function clearFilters() {
    setSearch("");
    setGenre("");
    setYear("");
    setSortBy("title");
  }

  return (
    <div className="catalog-explorer">
      <div className="catalog-toolbar">
        <label className="catalog-search">
          <span>Buscar por nombre</span>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.currentTarget.value)}
            placeholder="Ej. Mario Kart Wii"
          />
        </label>
        <label className="catalog-filter">
          <span>Género</span>
          <select value={genre} onChange={(event) => setGenre(event.currentTarget.value)}>
            <option value="">Todos los géneros</option>
            {GAME_GENRES.filter((item) => games.some((game) => game.genre.includes(item))).map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </label>
        <label className="catalog-filter">
          <span>Año de lanzamiento</span>
          <select value={year} onChange={(event) => setYear(event.currentTarget.value)}>
            <option value="">Todos los años</option>
            {years.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
        <label className="catalog-filter">
          <span>Ordenar por</span>
          <select value={sortBy} onChange={(event) => setSortBy(event.currentTarget.value as typeof sortBy)}>
            <option value="title">Nombre: A–Z</option>
            <option value="rating">Valoración</option>
            <option value="newest">Año: más reciente</option>
            <option value="oldest">Año: más antiguo</option>
          </select>
        </label>
        <button className="button button-secondary catalog-clear" type="button" onClick={clearFilters}>
          Limpiar filtros
        </button>
      </div>

      <div className="catalog-results-bar">
        <p className="catalog-status" aria-live="polite">
          {requestState === "loading" && `Mostrando ${filteredGames.length} juegos · sincronizando catálogo…`}
          {requestState === "ready" && `${filteredGames.length} ${filteredGames.length === 1 ? "videojuego" : "videojuegos"}`}
          {requestState === "error" && `${filteredGames.length} juegos · se conserva la selección del servidor porque la API no está disponible.`}
        </p>
        <button className="text-button" type="button" onClick={clearFilters}>Restablecer</button>
      </div>

      {filteredGames.length > 0 ? (
        <div className="game-grid">
          {filteredGames.map((game) => <GameCard key={game.id} game={game} />)}
        </div>
      ) : (
        <div className="empty-state catalog-empty">
          <span className="empty-symbol" aria-hidden="true">⌕</span>
          <div>
            <h2>No encontramos videojuegos</h2>
            <p>Prueba con otro nombre o cambia los filtros de género y año.</p>
            <button className="button button-secondary empty-clear" type="button" onClick={clearFilters}>Limpiar filtros</button>
          </div>
        </div>
      )}
      <p className="catalog-rating-note">Las valoraciones son muestras editoriales de ejemplo, no puntuaciones oficiales.</p>
    </div>
  );
}
