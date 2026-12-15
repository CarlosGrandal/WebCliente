"use client";

export default function GamesError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="not-found error-state" role="alert">
      <p className="not-found-code">CATÁLOGO NO DISPONIBLE</p>
      <h1>No pudimos cargar los videojuegos.</h1>
      <p>Ha ocurrido un problema temporal. Puedes volver a intentarlo.</p>
      <button className="button button-primary" type="button" onClick={reset}>
        Reintentar <span aria-hidden="true">↻</span>
      </button>
    </section>
  );
}
