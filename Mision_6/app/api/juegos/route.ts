import { getGames } from "@/lib/games";

export function GET() {
  return Response.json({ juegos: getGames() });
}
