import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Link className="footer-brand" href="/" aria-label="MiiWii, volver al inicio">
          <span className="brand-mark" aria-hidden="true">mw</span>
          <p>Un archivo para volver a jugar.</p>
        </Link>
        <span className="footer-copy">MiiWii · Enciclopedia de Nintendo Wii</span>
      </div>
    </footer>
  );
}
