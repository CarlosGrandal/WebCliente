export const GAME_GENRES = [
  "Deportes",
  "Carreras",
  "Plataformas",
  "Aventura",
  "Acción",
  "Acción y aventura",
  "Lucha",
  "Ritmo y baile",
  "Rol",
  "Simulación",
  "Minijuegos",
] as const;

export type GameGenre = (typeof GAME_GENRES)[number];

export type ReleaseRegion =
  | "Europa (PAL)"
  | "Norteamérica (NTSC)"
  | "Japón (NTSC-J)"
  | "Australia (PAL)";

export interface PlayerRange {
  min: number;
  max: number;
}

export interface Game {
  id: string;
  slug: string;
  title: string;
  description: string;
  /** Fecha ISO YYYY-MM-DD de la edición indicada en releaseRegion. */
  releaseDate: string;
  releaseYear: number;
  releaseRegion: ReleaseRegion;
  developer: string;
  publisher: string;
  genre: GameGenre[];
  players: PlayerRange | null;
  /** Ruta local a la portada o null para mostrar el placeholder de MiiWii. */
  cover: string | null;
  /** Escala editorial de ejemplo de 0 a 5; no es una puntuación oficial. */
  rating: number | null;
  ratingType: "editorial-example" | null;
  featured: boolean;
}

export type GameSubmission = Pick<
  Game,
  | "title"
  | "description"
  | "releaseDate"
  | "releaseRegion"
  | "developer"
  | "publisher"
  | "genre"
  | "players"
>;

export interface GameProposal extends Game {
  status: "pendiente";
  submittedAt: string;
}
