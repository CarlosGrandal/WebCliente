"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="not-found" role="alert">
      <p className="not-found-code">ALGO NO HA SALIDO BIEN</p>
      <h1>Vamos a intentarlo de nuevo.</h1>
      <p>Ha ocurrido un error inesperado al cargar esta página.</p>
      <button className="button button-primary" onClick={reset} type="button">Reintentar <span aria-hidden="true">↻</span></button>
    </section>
  );
}
