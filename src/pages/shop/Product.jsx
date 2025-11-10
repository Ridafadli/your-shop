import "./product.css"

import { ShoppingCart } from "phosphor-react";

export default function Product({product, addCart, p}) {

    

    return (
        <div>
            <img src={product.image} alt={product.title} width="200px" />
            <h2>{product.title}</h2>
            <p>{product.description}</p>
            <p>Price: ${product.price}</p>
            <button className="add-cart" onClick={() => addCart?.(p)}>Add to Cart <ShoppingCart size={20} /> </button>
        </div>
    )
}