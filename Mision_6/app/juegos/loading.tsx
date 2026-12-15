export default function GamesLoading() {
  return (
    <div className="page-wrap container loading-state" role="status" aria-live="polite" aria-busy="true">
      <p>Cargando el catálogo de videojuegos…</p>
      <div className="loading-line" />
    </div>
  );
}
