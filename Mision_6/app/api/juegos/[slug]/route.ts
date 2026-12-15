import { getGameBySlug } from "@/lib/games";

export async function GET(_request: Request, { params }: RouteContext<"/api/juegos/[slug]">) {
  const { slug } = await params;
  const game = getGameBySlug(slug);

  if (!game) {
    return Response.json({ error: "Juego no encontrado" }, { status: 404 });
  }

  return Response.json({ juego: game });
}
