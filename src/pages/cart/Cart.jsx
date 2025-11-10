import { useState } from "react";
import ProductCart from "./ProductCart";

export default function Cart({ productsInCart }) {
    
  const [quantities, setQuantities] = useState(
    productsInCart.reduce((acc, p) => ({ ...acc, [p.id]: 1 }), {})
  );

  const handleIncrement = (id) => {
    setQuantities(prev => ({ ...prev, [id]: prev[id] + 1 }));
  };

  const handleDecrement = (id) => {
    setQuantities(prev => ({ ...prev, [id]: Math.max(1, prev[id] - 1) }));
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Your Shopping Cart</h1>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {productsInCart.map(product => (
          <li key={product.id}>
            <ProductCart
              product={product}
              quantity={quantities[product.id]}
              onIncrement={() => handleIncrement(product.id)}
              onDecrement={() => handleDecrement(product.id)}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
