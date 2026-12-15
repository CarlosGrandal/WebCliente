import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { FavoriteButton } from "@/components/games/favorite-button";
import { FavoritesProvider } from "@/components/games/favorites-provider";

function renderFavoriteButton() {
  return render(
    <FavoritesProvider>
      <FavoriteButton gameId="WII-001" />
    </FavoritesProvider>,
  );
}

describe("favoritos", () => {
  it("añade y elimina el juego, reflejando ambos cambios en localStorage", async () => {
    const user = userEvent.setup();
    renderFavoriteButton();
    const button = screen.getByRole("button", { name: "Añadir a favoritos" });

    expect(button).toHaveAttribute("aria-pressed", "false");
    await user.click(button);
    expect(screen.getByRole("button", { name: "Quitar de favoritos" })).toHaveAttribute("aria-pressed", "true");
    expect(JSON.parse(window.localStorage.getItem("miiwii:favorites:v1") ?? "[]")).toEqual(["WII-001"]);

    await user.click(screen.getByRole("button", { name: "Quitar de favoritos" }));
    expect(screen.getByRole("button", { name: "Añadir a favoritos" })).toHaveAttribute("aria-pressed", "false");
    expect(JSON.parse(window.localStorage.getItem("miiwii:favorites:v1") ?? "[]")).toEqual([]);
  });

  it("recupera un favorito guardado tras hidratar sin cambiar el marcado inicial del servidor", async () => {
    window.localStorage.setItem("miiwii:favorites:v1", JSON.stringify(["WII-001"]));
    const app = (
      <FavoritesProvider>
        <FavoriteButton gameId="WII-001" />
      </FavoritesProvider>
    );
    const container = document.createElement("div");
    container.innerHTML = renderToString(app);
    document.body.appendChild(container);

    render(app, { container, hydrate: true });

    await waitFor(() => {
      expect(screen.getByRole("button", { name: "Quitar de favoritos" })).toHaveAttribute("aria-pressed", "true");
    });
  });

  it("ignora datos corruptos y refleja cambios de almacenamiento de otra pestaña", async () => {
    window.localStorage.setItem("miiwii:favorites:v1", "{ esto no es JSON }");
    renderFavoriteButton();

    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("aria-pressed", "false");

    window.localStorage.setItem("miiwii:favorites:v1", JSON.stringify(["WII-001"]));
    window.dispatchEvent(new StorageEvent("storage", {
      key: "miiwii:favorites:v1",
      newValue: JSON.stringify(["WII-001"]),
    }));

    await waitFor(() => expect(button).toHaveAttribute("aria-pressed", "true"));
  });
});
