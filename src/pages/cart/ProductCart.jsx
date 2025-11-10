import "./ProductCart.css";

export default function ProductCart({ product, quantity, onIncrement, onDecrement }) {
  return (
    <div className="product-cart">
      <img src={product.image} alt={product.title} width="80" />
      <div className="product-info">
        <h3>{product.title}</h3>
        <p>Price: ${product.price}</p>
      </div>
      <div className="product-quantity">
        <button onClick={onDecrement} disabled={quantity <= 1}>−</button>
        <span>{quantity}</span>
        <button onClick={onIncrement}>+</button>
      </div>
    </div>
  );
}
