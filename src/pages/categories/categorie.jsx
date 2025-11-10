import useProducts from "../../useProducts";
import Product from "../shop/Product"

export default function Categorie({addCart}) {

    const category = decodeURIComponent(window.location.pathname.split("/").pop());
    const data = useProducts(`https://fakestoreapi.com/products/category/${category}`);

    return (
    <div className="shop-container">
                <h1>Welcome to MATJARBIG Shop</h1>
                <h3>Our Products</h3>
                <div>
                    <ul>
                        {data.map(d => (
                            <li key={d.id}>
                                <Product  p={d.id} product={d} addCart={addCart} />
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
)
}