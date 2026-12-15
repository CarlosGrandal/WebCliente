import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner footer-main">
        <div className="footer-about">
          <Link className="footer-brand" href="/" aria-label="MiiWii, volver al inicio">
            <span className="brand-mark" aria-hidden="true">mw</span>
            <span className="brand-name">Mii<span>Wii</span></span>
          </Link>
          <p>Un archivo digital para descubrir y recordar los videojuegos de Nintendo Wii.</p>
        </div>
        <nav className="footer-nav" aria-label="Navegación del pie de página">
          <span>Explora</span>
          <Link href="/">Inicio</Link>
          <Link href="/juegos">Catálogo</Link>
          <Link href="/acerca-de">Acerca de MiiWii</Link>
        </nav>
      </div>
      <div className="footer-bottom">
        <div className="footer-inner footer-bottom-inner">
          <span className="footer-copy">MiiWii · Enciclopedia de Nintendo Wii</span>
          <span className="footer-copy">Proyecto independiente, dedicado a preservar la memoria del juego.</span>
        </div>
      </div>
    </footer>
  );
}
