import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import RootError from "@/app/error";
import GamesError from "@/app/juegos/error";
import RootLoading from "@/app/loading";
import GamesLoading from "@/app/juegos/loading";
import GameLoading from "@/app/juegos/[slug]/loading";
import GameNotFound from "@/app/juegos/[slug]/not-found";

describe("estados de error y carga", () => {
  it("muestra un mensaje seguro y permite reintentar sin exponer el error interno", () => {
    const reset = vi.fn();
    render(<GamesError error={new Error("DATABASE_PASSWORD=secret") } reset={reset} />);

    expect(screen.getByRole("alert")).toHaveTextContent("No pudimos cargar los videojuegos.");
    expect(screen.queryByText(/DATABASE_PASSWORD|secret/)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Reintentar" }));
    expect(reset).toHaveBeenCalledOnce();
  });

  it("ofrece recuperación también en el límite global de la aplicación", () => {
    const reset = vi.fn();
    render(<RootError error={new Error("Detalle técnico privado")} reset={reset} />);

    expect(screen.getByRole("alert")).toHaveTextContent("No pudimos cargar esta página.");
    expect(screen.queryByText("Detalle técnico privado")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Intentar de nuevo" }));
    expect(reset).toHaveBeenCalledOnce();
  });

  it("presenta estados de carga accesibles para el sitio, el catálogo y una ficha", () => {
    const { unmount } = render(<RootLoading />);
    expect(screen.getByRole("status")).toHaveTextContent("Preparando MiiWii");
    unmount();

    const catalog = render(<GamesLoading />);
    expect(screen.getByRole("status")).toHaveTextContent("Cargando el catálogo de videojuegos");
    catalog.unmount();

    render(<GameLoading />);
    expect(screen.getByRole("status")).toHaveTextContent("Cargando la ficha del videojuego");
  });

  it("explica que la ficha no existe y ofrece volver al catálogo", () => {
    render(<GameNotFound />);

    expect(screen.getByRole("heading", { name: "No encontramos este videojuego." })).toBeVisible();
    expect(screen.getByRole("link", { name: /Volver al catálogo/ })).toHaveAttribute("href", "/juegos");
  });
});
