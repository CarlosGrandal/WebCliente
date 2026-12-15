export function EmptyCatalog() {
  return (
    <section className="empty-state" aria-labelledby="empty-title">
      <span className="empty-symbol" aria-hidden="true">◎</span>
      <div>
        <h2 id="empty-title">El catálogo está tomando forma</h2>
        <p>Las fichas de videojuegos aparecerán aquí. Esta base ya está lista para recibirlas.</p>
      </div>
    </section>
  );
}
