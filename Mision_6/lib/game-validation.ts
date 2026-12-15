import { GAME_GENRES } from "@/types/game";
import type { GameGenre, GameSubmission, PlayerRange, ReleaseRegion } from "@/types/game";

const RELEASE_REGIONS: readonly ReleaseRegion[] = [
  "Europa (PAL)",
  "Norteamérica (NTSC)",
  "Japón (NTSC-J)",
  "Australia (PAL)",
];

export type SubmissionValidation =
  | { ok: true; value: GameSubmission }
  | { ok: false; fields: Record<string, string> };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isCalendarDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(parsed.valueOf()) && parsed.toISOString().slice(0, 10) === value;
}

function isPlayerRange(value: unknown): value is PlayerRange | null {
  if (value === null) return true;
  if (!isRecord(value)) return false;
  return (
    Number.isInteger(value.min) &&
    Number.isInteger(value.max) &&
    Number(value.min) >= 1 &&
    Number(value.max) >= Number(value.min) &&
    Number(value.max) <= 16
  );
}

export function validateGameSubmission(value: unknown): SubmissionValidation {
  if (!isRecord(value)) {
    return { ok: false, fields: { body: "El cuerpo debe ser un objeto JSON." } };
  }

  const fields: Record<string, string> = {};
  const title = typeof value.title === "string" ? value.title.trim() : "";
  const description = typeof value.description === "string" ? value.description.trim() : "";
  const releaseDate = typeof value.releaseDate === "string" ? value.releaseDate : "";
  const developer = typeof value.developer === "string" ? value.developer.trim() : "";
  const publisher = typeof value.publisher === "string" ? value.publisher.trim() : "";
  const releaseRegion = value.releaseRegion;

  if (title.length < 2 || title.length > 120) {
    fields.title = "El título debe tener entre 2 y 120 caracteres.";
  }
  if (description.length < 10 || description.length > 1000) {
    fields.description = "La descripción debe tener entre 10 y 1000 caracteres.";
  }
  if (!isCalendarDate(releaseDate)) {
    fields.releaseDate = "Usa una fecha real con formato AAAA-MM-DD.";
  }
  if (developer.length < 2 || developer.length > 120) {
    fields.developer = "Indica un estudio de desarrollo válido.";
  }
  if (publisher.length < 2 || publisher.length > 120) {
    fields.publisher = "Indica una editora válida.";
  }
  if (!RELEASE_REGIONS.includes(releaseRegion as ReleaseRegion)) {
    fields.releaseRegion = "Selecciona una región de lanzamiento admitida.";
  }

  const genres = value.genre;
  if (
    !Array.isArray(genres) ||
    genres.length === 0 ||
    genres.some((item) => !GAME_GENRES.includes(item as GameGenre))
  ) {
    fields.genre = "Selecciona al menos un género admitido.";
  }

  if (!isPlayerRange(value.players)) {
    fields.players = "Indica un rango de jugadores válido o null si se desconoce.";
  }

  if (Object.keys(fields).length > 0) return { ok: false, fields };

  return {
    ok: true,
    value: {
      title,
      description,
      releaseDate,
      releaseRegion: releaseRegion as ReleaseRegion,
      developer,
      publisher,
      genre: genres as GameGenre[],
      players: value.players as PlayerRange | null,
    },
  };
}
