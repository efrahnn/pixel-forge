import { FaStar } from "react-icons/fa";

function SillasProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="product-price">S/ {product.price.toFixed(2)}</p>
        <div className="product-rating">
          {Array.from({ length: 5 }, (_, i) => (
            <FaStar
              key={i}
              className={i < product.rating ? "star-filled" : "star-empty"}
            />
          ))}
        </div>
        <button className="product-cart" onClick={() => onAddToCart(product)}>
          Agregar al carrito
        </button>
      </div>
    </div>
  );
}

export default SillasProductCard;
