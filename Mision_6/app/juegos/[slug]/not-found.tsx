import Link from "next/link";

export default function GameNotFound() {
  return (
    <section className="not-found">
      <p className="not-found-code">FICHA NO DISPONIBLE</p>
      <h1>Este juego aún no está aquí.</h1>
      <p>La ficha solicitada no existe en el catálogo de MiiWii.</p>
      <Link className="button button-primary" href="/juegos">Volver al catálogo <span aria-hidden="true">→</span></Link>
    </section>
  );
}
