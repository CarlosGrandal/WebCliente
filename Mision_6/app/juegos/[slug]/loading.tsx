export default function GameLoading() {
  return (
    <div className="page-wrap container loading-state" role="status" aria-live="polite" aria-busy="true">
      <p>Cargando la ficha del videojuego…</p>
      <div className="loading-line" />
    </div>
  );
}
