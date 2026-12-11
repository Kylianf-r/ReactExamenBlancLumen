import {useEffect, useState} from "react";
import AtelierCard from "../components/AtelierCard.jsx";

export default function ReservationPage({profilActif}) {
    const [reservations, setReservations] = useState([]);
    const [ateliers, setAteliers] = useState([]);
    useEffect(() => {
        fetch("http://localhost:3001/reservations")
            .then((res) => res.json())
            .then((data) => setReservations(data));
        fetch("http://localhost:3001/ateliers")
            .then((res) => res.json())
            .then((data) => setAteliers(data));
    }, []);
    const mesReservations = reservations.filter(
        reservation => reservation.profilId === profilActif
    );
    return (
        <main className="atelier-page">
            <h1>Profil</h1>
            <p>Espace : {profilActif}</p>
            <h1>Vos réservations</h1>
            <section className="atelier">
                {mesReservations.map(reservation => {
                    const atelier = ateliers.find(
                        a => String(a.id) === String(reservation.atelierId)
                    );

                    if (!atelier) return null;

                    return (
                        <AtelierCard key={reservation.id} {...atelier} />
                    );
                })}
            </section>
        </main>
    )
}