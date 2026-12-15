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
    return games.filter((game) => {
      const matchesTitle = normalizeSearchText(game.title).includes(normalizedSearch);
      const matchesGenre = !genre || game.genre.includes(genre as (typeof GAME_GENRES)[number]);
      return matchesTitle && matchesGenre;
    });
  }, [games, search, genre]);

  return (
    <div className="catalog-explorer">
      <div className="catalog-toolbar">
        <label className="catalog-search">
          <span>Buscar por título</span>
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
      </div>

      <p className="catalog-status" aria-live="polite">
        {requestState === "loading" && "Catálogo cargado en servidor; sincronizando con la API…"}
        {requestState === "ready" && `${filteredGames.length} videojuegos`}
        {requestState === "error" && `Se muestra el catálogo inicial (${filteredGames.length} videojuegos). No se pudo actualizar desde la API.`}
      </p>

      {filteredGames.length > 0 ? (
        <div className="game-grid">
          {filteredGames.map((game) => <GameCard key={game.id} game={game} />)}
        </div>
      ) : (
        <div className="empty-state catalog-empty">
          <span className="empty-symbol" aria-hidden="true">⌕</span>
          <div>
            <h2>No hay juegos con esos filtros</h2>
            <p>Prueba con otro título o selecciona un género diferente.</p>
          </div>
        </div>
      )}
      <p className="catalog-rating-note">Las valoraciones son muestras editoriales de ejemplo, no puntuaciones oficiales.</p>
    </div>
  );
}
