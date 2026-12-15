import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { CatalogExplorer } from "@/components/games/catalog-explorer";
import { FavoritesProvider } from "@/components/games/favorites-provider";
import { getGames } from "@/lib/games";

const catalog = getGames();

function renderCatalog() {
  return render(
    <FavoritesProvider>
      <CatalogExplorer initialGames={catalog} />
    </FavoritesProvider>,
  );
}

beforeEach(() => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ juegos: catalog, total: catalog.length }),
  }));
});

describe("explorador del catálogo", () => {
  it("consulta la API y filtra las tarjetas por el nombre escrito", async () => {
    const user = userEvent.setup();
    renderCatalog();

    await waitFor(() => expect(fetch).toHaveBeenCalledWith("/api/juegos", { cache: "no-store" }));
    await user.type(screen.getByRole("searchbox", { name: "Buscar por nombre" }), "Mario Kart Wii");

    expect(await screen.findByRole("heading", { level: 2, name: "Mario Kart Wii" })).toBeVisible();
    expect(screen.queryByRole("heading", { level: 2, name: "Wii Sports" })).not.toBeInTheDocument();
    expect(screen.getByText("1 videojuego")).toBeVisible();
  });

  it("muestra un estado vacío observable cuando la búsqueda no coincide", async () => {
    const user = userEvent.setup();
    renderCatalog();

    await user.type(screen.getByRole("searchbox", { name: "Buscar por nombre" }), "Juego sin coincidencias");

    expect(await screen.findByRole("heading", { level: 2, name: "No encontramos videojuegos" })).toBeVisible();
    expect(screen.getByText("Prueba con otro nombre o cambia los filtros de género y año.")).toBeVisible();
    expect(screen.getAllByRole("button", { name: "Limpiar filtros" }).length).toBeGreaterThan(0);
  });

  it("restablece nombre y filtros cuando se pulsa Limpiar filtros", async () => {
    const user = userEvent.setup();
    renderCatalog();
    await user.type(screen.getByRole("searchbox", { name: "Buscar por nombre" }), "Mario Kart Wii");
    expect(await screen.findByText("1 videojuego")).toBeVisible();

    await user.click(screen.getAllByRole("button", { name: "Limpiar filtros" })[0]!);

    expect(screen.getByRole("searchbox", { name: "Buscar por nombre" })).toHaveValue("");
    expect(await screen.findByText("20 videojuegos")).toBeVisible();
  });

  it("conserva los datos iniciales del servidor si falla la API", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("internal network details")));
    renderCatalog();

    expect(await screen.findByText(/se conserva la selección del servidor/i)).toBeVisible();
    expect(screen.getByRole("heading", { level: 2, name: "Mario Kart Wii" })).toBeVisible();
    expect(screen.queryByText(/internal network details/i)).not.toBeInTheDocument();
  });
});
