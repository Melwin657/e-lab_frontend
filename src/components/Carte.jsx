export default function Carte({ titre, icone: Icone, children }) {
  return (
    <section className="carte">
      {titre && (
        <header className="carte-entete">
          {Icone && <Icone size={20} aria-hidden="true" />}
          <h2>{titre}</h2>
        </header>
      )}
      {children}
    </section>
  );
}