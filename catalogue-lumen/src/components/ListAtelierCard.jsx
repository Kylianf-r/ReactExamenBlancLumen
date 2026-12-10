import AtelierCard from "./AtelierCard.jsx";

export default function ListAtelierCard({ ateliers, search }) {
    const recherche = search.trim().toLowerCase();
    const filteredAteliers = ateliers.filter((atelier) =>
        atelier.titre.toLowerCase().includes(recherche)
    );
    return (
        <section aria-label="Produits">
            {filteredAteliers.map((atelier) => (
                <AtelierCard key={atelier.id} {...atelier} />
            ))}
        </section>
    );
}