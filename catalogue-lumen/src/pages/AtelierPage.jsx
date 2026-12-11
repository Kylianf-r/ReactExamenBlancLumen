import ListAtelierCard from "../components/ListAtelierCard.jsx";
import { useState, useEffect} from "react";
import './AtelierPage.css'
import SearchBar from "../components/SearchBar.jsx";

export default function AtelierPage({profil}) {
    const [search, setSearch] = useState('');

    const [ateliers, setAtelier] = useState([]);
    useEffect(() => {
        fetch("http://localhost:3001/ateliers")
            .then(res => res.json())
            .then(data => setAtelier(data))
    }, []);
    return (
        <main className="atelier-page">
            <section className="atelier">
                <h1>Nos Ateliers</h1>
                <p>Espace : {profil}</p>
                <SearchBar search={search} setSearch={setSearch} />
                <ListAtelierCard ateliers={ateliers} search={search} />
            </section>
        </main>
    )
}