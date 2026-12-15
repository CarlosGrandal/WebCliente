import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="MiiWii, inicio">
          <span className="brand-mark" aria-hidden="true">mw</span>
          <span className="brand-name">Mii<span>Wii</span></span>
        </Link>
        <nav className="primary-nav" aria-label="Navegación principal">
          <Link href="/">Inicio</Link>
          <Link className="nav-catalog" href="/juegos">Catálogo <span aria-hidden="true">⌄</span></Link>
          <Link href="/acerca-de">Acerca de MiiWii</Link>
        </nav>
      </div>
    </header>
  );
}
