"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="not-found error-state" role="alert">
      <p className="not-found-code">ALGO NO HA SALIDO BIEN</p>
      <h1>No pudimos cargar esta página.</h1>
      <p>Ha ocurrido un error inesperado al cargar esta página.</p>
      <button className="button button-primary" onClick={reset} type="button">Intentar de nuevo <span aria-hidden="true">↻</span></button>
    </section>
  );
}
