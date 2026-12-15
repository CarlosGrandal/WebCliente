"use client";

import "./globals.css";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="es">
      <body>
        <main className="not-found error-state" role="alert">
          <p className="not-found-code">MIIWII · ERROR</p>
          <h1>La aplicación no pudo abrirse.</h1>
          <p>Se ha producido un problema inesperado. Inténtalo de nuevo.</p>
          <button className="button button-primary" type="button" onClick={reset}>
            Volver a intentar <span aria-hidden="true">↻</span>
          </button>
        </main>
      </body>
    </html>
  );
}
