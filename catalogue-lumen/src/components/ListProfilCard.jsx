import ProfilCard from "./ProfilCard.jsx";

export default function ListProfilCard({ profils }) {
    return (
        <section aria-label="Produits">
            {profils.map((profil) => (
                <ProfilCard key={profil.id} {...profil} />
            ))}
        </section>
    );
}