
export default function ReservationPage({profil}) {

    return (
        <main className="atelier-page">
            <h1>Profil</h1>
            <p>Espace : {profil}</p>
            <section className="atelier">
                <h1>Vos Réservations</h1>
            </section>
        </main>
    )
}