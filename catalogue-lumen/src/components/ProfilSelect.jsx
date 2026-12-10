import {useEffect, useState} from "react";

export default function ProfilSelect({ profils, valeur, onChange }) {
    return (
        <div>
            <label htmlFor="profil">Espace affiché</label>
            <select
                id="profil"
                value={valeur}
                onChange={(event) => onChange(event.target.value)}
            >
                <option value="visiteur">Visiteur</option>
                {profils.map((profil) => (
                    <option key={profil.id} value={profil.id}>
                        {profil.nom}
                    </option>
                ))}
            </select>
        </div>
    );
}