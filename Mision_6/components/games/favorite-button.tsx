"use client";

import { useFavorites } from "@/components/games/favorites-provider";

export function FavoriteButton({ gameId, className = "" }: { gameId: string; className?: string }) {
  const { isFavorite, isReady, toggleFavorite } = useFavorites();
  const active = isFavorite(gameId);

  return (
    <button
      type="button"
      className={`favorite-button ${className}`.trim()}
      aria-label={active ? "Quitar de favoritos" : "Añadir a favoritos"}
      aria-pressed={active}
      title={active ? "Quitar de favoritos" : "Añadir a favoritos"}
      disabled={!isReady}
      onClick={() => toggleFavorite(gameId)}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M20.8 4.7a5.5 5.5 0 0 0-7.8 0L12 5.8l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.4 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
      </svg>
      <span className="sr-only">{active ? "Favorito" : "Añadir a favoritos"}</span>
    </button>
  );
}
