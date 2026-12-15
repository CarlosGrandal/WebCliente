export default function Loading() {
  return (
    <div className="page-wrap container loading-state" role="status" aria-live="polite" aria-busy="true">
      <p>Preparando MiiWii…</p>
      <div className="loading-line" />
    </div>
  );
}
