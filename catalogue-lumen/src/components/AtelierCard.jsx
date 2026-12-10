import './AtelierCard.css'

export default function AtelierCard({titre, categorie, duree, places, description, image}) {
    return (
        <div className="card">
            <div className="container">
                <img
                    src={image}
                    alt="atelier"
                />
                <h4><b>{titre} | {duree} min</b></h4>
                <p>Thème : {categorie}</p>
                <p>{places} places</p>
                <p>{description}</p>
                <p>
                    <button>Add to Cart</button>
                </p>
            </div>
        </div>
    )
}