import { randomUUID } from "node:crypto";
import { describe, expect, it } from "vitest";
import { GET as getGames, POST } from "@/app/api/juegos/route";
import { GET as getGame } from "@/app/api/juegos/[slug]/route";

function jsonRequest(body: unknown) {
  return new Request("http://localhost/api/juegos", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

function validProposal(title: string) {
  return {
    title,
    description: "Una propuesta de prueba con datos suficientemente completos.",
    releaseDate: "2010-03-19",
    releaseRegion: "Europa (PAL)",
    developer: "Estudio de prueba",
    publisher: "Editora de prueba",
    genre: ["Aventura"],
    players: { min: 1, max: 2 },
  };
}

describe("Route Handlers de videojuegos", () => {
  it("GET /api/juegos devuelve el catálogo tipado y el total correcto", async () => {
    const response = getGames(new Request("http://localhost/api/juegos"));
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.total).toBe(20);
    expect(body.juegos).toEqual(expect.arrayContaining([
      expect.objectContaining({ slug: "wii-sports", title: "Wii Sports" }),
    ]));
  });

  it("GET /api/juegos/[slug] devuelve exactamente el juego solicitado", async () => {
    const response = await getGame(new Request("http://localhost/api/juegos/mario-kart-wii"), {
      params: Promise.resolve({ slug: "mario-kart-wii" }),
    });
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.juego.title).toBe("Mario Kart Wii");
    expect(body.juego.slug).toBe("mario-kart-wii");
  });

  it("GET /api/juegos/[slug] responde 404 y un código estable cuando el juego no existe", async () => {
    const response = await getGame(new Request("http://localhost/api/juegos/juego-inventado"), {
      params: Promise.resolve({ slug: "juego-inventado" }),
    });
    const body = await response.json();

    expect(response.status).toBe(404);
    expect(body.error.code).toBe("GAME_NOT_FOUND");
  });

  it("POST acepta una propuesta válida como pendiente sin publicarla en el catálogo", async () => {
    const title = `Propuesta de test ${randomUUID()}`;
    const response = await POST(jsonRequest(validProposal(title)));
    const body = await response.json();
    const catalogResponse = getGames(new Request("http://localhost/api/juegos"));
    const catalog = await catalogResponse.json();

    expect(response.status).toBe(201);
    expect(body.propuesta.title).toBe(title);
    expect(body.propuesta.status).toBe("pendiente");
    expect(body.propuesta.releaseYear).toBe(2010);
    expect(catalog.total).toBe(20);
  });

  it("POST rechaza una propuesta incompleta con 400 y campos identificados", async () => {
    const response = await POST(jsonRequest({ title: "Solo un título" }));
    const body = await response.json();

    expect(response.status).toBe(400);
    expect(body.error.code).toBe("INVALID_PROPOSAL");
    expect(body.error.fields).toHaveProperty("description");
    expect(body.error.fields).toHaveProperty("releaseDate");
  });

  it("POST rechaza tipos incorrectos y JSON mal formado con 400", async () => {
    const typed = await POST(jsonRequest({
      ...validProposal("Propuesta con tipos erróneos"),
      genre: "Aventura",
      players: "dos jugadores",
    }));
    const typedBody = await typed.json();
    const malformed = await POST(new Request("http://localhost/api/juegos", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: "{ no es json",
    }));

    expect(typed.status).toBe(400);
    expect(typedBody.error.fields).toHaveProperty("genre");
    expect(typedBody.error.fields).toHaveProperty("players");
    expect(malformed.status).toBe(400);
    expect((await malformed.json()).error.code).toBe("INVALID_JSON");
  });
});
