import { apiError } from "@/lib/api-response";
import { getGames } from "@/lib/games";
import { addGameProposal } from "@/lib/game-proposals";
import { validateGameSubmission } from "@/lib/game-validation";
import type { GamesApiResponse, ProposalApiResponse } from "@/types/api";

export function GET(request: Request) {
  const searchParams = new URL(request.url).searchParams;
  const yearValue = searchParams.get("anio");
  const year =
    yearValue === null
      ? undefined
      : /^\d{4}$/.test(yearValue)
        ? Number(yearValue)
        : Number.NaN;
  const juegos = getGames({
    genre: searchParams.get("genero") ?? undefined,
    year,
    search: searchParams.get("busqueda") ?? searchParams.get("q") ?? undefined,
  });

  const response: GamesApiResponse = {
    juegos,
    total: juegos.length,
    notaValoracion:
      "Las valoraciones son muestras editoriales de ejemplo y no puntuaciones oficiales.",
  };

  return Response.json(response, { status: 200 });
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return apiError(400, "INVALID_JSON", "El cuerpo debe contener JSON válido.");
  }

  const validation = validateGameSubmission(body);
  if (!validation.ok) {
    return apiError(
      400,
      "INVALID_PROPOSAL",
      "Revisa los campos de la propuesta.",
      validation.fields,
    );
  }

  const result = addGameProposal(validation.value);
  if (!result.ok) {
    return apiError(
      400,
      "DUPLICATE_PROPOSAL",
      "Ya existe un juego o una propuesta con ese título.",
    );
  }

  const response: ProposalApiResponse = {
    propuesta: result.proposal,
    aviso:
      "Propuesta recibida en memoria temporal del servidor; no se añade al catálogo publicado.",
  };

  return Response.json(response, { status: 201 });
}
