import './ProfilCard.css'

export default function ProfilCard({nom, role, avatar}) {
    return (
        <div className="card">
            <div className="container">
                <h3>{avatar}</h3>
                <h4><b>{nom} | {role}</b></h4>
            </div>
        </div>
    )
}