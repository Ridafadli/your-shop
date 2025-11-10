import { Link } from "react-router-dom";
import "./categories.css";

export default function Categories() {

    const data = [
        {title: "Men's Clothing", image: "images.jpeg", path: `/categories/${encodeURIComponent("men's clothing")}`},
        {title: "Jewelery", image: "jewerly.webp", path: `/categories/${encodeURIComponent("jewelery")}`},
        {title: "Electronics", image: "electronics.jpg", path: `/categories/${encodeURIComponent("electronics")}`},
        {title: "Women's Clothing", image: "women.jpg", path: `/categories/${encodeURIComponent("women's clothing")}`},
    ]

    return (
       <div className="categories-container">
        {data.map(d => (
            <Component title={d.title} image={d.image} path={d.path} />
        ))}
       </div>
    )
}

function Component({title, image, path}) {
    return (
        <div className="categorie">
            <h3>{title}</h3>
            <img src={image} alt={title} width="250px" height="300px" /><br />
            <Link to={path}>
                <button>Voir les Produits</button>
            </Link>
        </div>
    )
}