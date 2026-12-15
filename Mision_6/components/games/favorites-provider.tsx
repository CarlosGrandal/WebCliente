"use client";

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from "react";

const STORAGE_KEY = "miiwii:favorites:v1";
const CHANGE_EVENT = "miiwii:favorites-change";

interface FavoritesContextValue {
  favorites: string[];
  isReady: boolean;
  isFavorite: (gameId: string) => boolean;
  toggleFavorite: (gameId: string) => void;
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

function readSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function subscribe(onStoreChange: () => void) {
  function onStorageChange(event: StorageEvent) {
    if (event.key === null || event.key === STORAGE_KEY) onStoreChange();
  }
  window.addEventListener("storage", onStorageChange);
  window.addEventListener(CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStorageChange);
    window.removeEventListener(CHANGE_EVENT, onStoreChange);
  };
}

function parseSnapshot(snapshot: string | null): string[] {
  if (!snapshot) return [];
  try {
    const parsed: unknown = JSON.parse(snapshot);
    return Array.isArray(parsed) && parsed.every((id) => typeof id === "string")
      ? [...new Set(parsed)]
      : [];
  } catch {
    return [];
  }
}

function persistFavorites(favorites: string[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  } catch {
    // Los favoritos siguen disponibles durante esta sesión si el almacenamiento está bloqueado.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function FavoritesProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  const snapshot = useSyncExternalStore(subscribe, readSnapshot, () => null);
  const favorites = useMemo(() => parseSnapshot(snapshot), [snapshot]);
  const isReady = snapshot !== null;

  const isFavorite = useCallback((gameId: string) => favorites.includes(gameId), [favorites]);
  const toggleFavorite = useCallback((gameId: string) => {
    const current = parseSnapshot(readSnapshot());
    persistFavorites(current.includes(gameId)
      ? current.filter((id) => id !== gameId)
      : [...current, gameId]);
  }, []);

  const value = useMemo(
    () => ({ favorites, isReady, isFavorite, toggleFavorite }),
    [favorites, isReady, isFavorite, toggleFavorite],
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error("useFavorites debe usarse dentro de FavoritesProvider.");
  return context;
}
