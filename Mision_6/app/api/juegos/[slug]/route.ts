import { apiError } from "@/lib/api-response";
import { getGameBySlug } from "@/lib/games";
import type { GameApiResponse } from "@/types/api";

export async function GET(_request: Request, { params }: RouteContext<"/api/juegos/[slug]">) {
  const { slug } = await params;
  const game = getGameBySlug(slug);

  if (!game) {
    return apiError(404, "GAME_NOT_FOUND", "No se encontró un videojuego con ese slug.");
  }

  const response: GameApiResponse = { juego: game };
  return Response.json(response, { status: 200 });
}
