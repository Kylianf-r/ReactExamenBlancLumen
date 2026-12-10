import './Header.css'
import { NavLink } from "react-router";


export default function Header() {
    return (
        <nav className="topnav">
            <NavLink to="/">Accueil</NavLink>
            <NavLink to="/ateliers">Ateliers</NavLink>
            <NavLink to="/reservations">Réservations</NavLink>
        </nav>
    )
}