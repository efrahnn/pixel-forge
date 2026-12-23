import { FaStar } from "react-icons/fa";
import { useCart } from "../../context/useCart";
import fireMarioImg from "../../assets/images/fireMario.jpg"
import joyConImg from "../../assets/images/joyCon.jpg"
import rogAllyImg from "../../assets/images/rogAlly.jpg"
import logitechG321Img from "../../assets/images/cascoLogitech.jpg"
import "./NewReleases.css";
import { FaRocket } from "react-icons/fa"

const newReleases = [
  {
    id: 1,
    name: "Fire Mario Peluche coleccionable con cabeza de plástico",
    price: 104.90,
    image: fireMarioImg,
    rating: 5,
  },
  {
    id: 2,
    name: "Control Joy-Con 2 Morado y verde Nintendo Switch 2",
    price: 379.90,
    image: joyConImg,
    rating: 4,
  },
  {
    id: 3,
    name: "Asus ROG Xbox Ally consola portátil",
    price: 2299.90,
    image: rogAllyImg,
    rating: 5,
  },
  {
    id: 4,
    name: "Logitech G321 Lightspeed Audífonos Blanco",
    price: 329.90,
    image: logitechG321Img,
    rating: 4,
  },
];

function NewReleases() {
  const { addToCart } = useCart();

  return (
    <section className="new-releases">
      <h2 className="new-releases-title"><FaRocket/> Nuevos Lanzamientos</h2>

      <div className="new-releases-grid">
        {newReleases.map((product) => (
          <div className="product-card" key={product.id}>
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

              <button
                className="product-cart"
                onClick={() => addToCart(product)}
              >
                Agregar al carrito
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default NewReleases;