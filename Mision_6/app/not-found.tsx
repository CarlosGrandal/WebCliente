import Link from "next/link";

export default function NotFound() {
  return (
    <section className="not-found">
      <p className="not-found-code">404 · FUERA DEL MAPA</p>
      <h1>Esta página no existe.</h1>
      <p>Puede que el enlace haya cambiado. Vuelve al inicio y continúa explorando.</p>
      <Link className="button button-primary" href="/">Volver al inicio <span aria-hidden="true">→</span></Link>
    </section>
  );
}
