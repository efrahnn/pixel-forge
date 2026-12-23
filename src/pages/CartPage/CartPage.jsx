import { useCart } from "../../context/useCart";
import "./CartPage.css";

function CartPage() {
  const { cartItems, removeFromCart } = useCart();

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <h1>Tu carrito</h1>
        <p>Todavía no agregaste ningún producto.</p>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Tu carrito</h1>

      <div className="cart-list">
        {cartItems.map((item) => (
          <div className="cart-item" key={item.id}>
            <img src={item.image} alt={item.name} />

            <div className="cart-item-info">
              <h3>{item.name}</h3>
              <p>S/ {item.price.toFixed(2)} x {item.quantity}</p>
            </div>

            <p className="cart-item-subtotal">
              S/ {(item.price * item.quantity).toFixed(2)}
            </p>

            <button
              className="cart-item-remove"
              onClick={() => removeFromCart(item.id)}
            >
              Eliminar
            </button>
          </div>
        ))}
      </div>

      <div className="cart-total">
        <h2>Total: S/ {total.toFixed(2)}</h2>
      </div>
    </div>
  );
}

export default CartPage;