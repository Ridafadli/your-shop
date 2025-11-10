import Product from "./Product"
import "./shop.css"
import useProducts from "../../useProducts"

export default function Shop({addCart}) {

    const products = useProducts("https://fakestoreapi.com/products");
    
    return (
        <div className="shop-container">
            <h1>Welcome to <span>YOUR SHOP</span></h1>
            <h3>Our Products</h3>
            <div>
                <ul>
                    {products.map(p => (
                        <li key={p.id}>
                            <Product  p={p.id} product={p} addCart={addCart} />
                            {/* men's clothing, jewelery, electronics, women's clothing */}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}