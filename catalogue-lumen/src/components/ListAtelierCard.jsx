import AtelierCard from "./AtelierCard.jsx";

export default function ListAtelierCard({ ateliers, search }) {
    const recherche = search.trim().toLowerCase();
    const filteredAteliers = ateliers.filter((atelier) =>
        atelier.titre.toLowerCase().includes(recherche)
    );
    const nombreAteliers = filteredAteliers.length;
    const dureeTotale = filteredAteliers.reduce(
        (total, atelier) => total + atelier.duree,
        0
    );
    return (
        <section aria-label="Produits">
            <p role="status">
                {nombreAteliers} atelier{nombreAteliers > 1 ? 's' : ''} · {dureeTotale} min
            </p>
            {nombreAteliers === 0 && <p>Aucun atelier ne correspond à ta recherche.</p>}
            <div className="atelier-grid">
                {filteredAteliers.map((atelier) => (
                <AtelierCard key={atelier.id} {...atelier} />
                ))}
            </div>
        </section>
    );
}