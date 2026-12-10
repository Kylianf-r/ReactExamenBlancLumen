import ListProfilCard from "../components/ListProfilCard.jsx";

export default function HomePage({ profil }) {
    return (
        <main className="home-page">
            <section className="about">
                <h1>Lumen - website</h1>
                <p>Lumen est une application de gestion et de consultation d'ateliers</p>
            </section>

            <section className="about">
                <h2>Votre profil</h2>
                {profil ? (
                    <ListProfilCard profils={[profil]} />
                ) : (
                    <p>Espace visiteur</p>
                )}
            </section>
        </main>
    )
}