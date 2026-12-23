import { Link } from "react-router-dom";
import spidermanImg from "../../assets/images/spiderman.jpg"
import wwe2k26Img from "../../assets/images/wwe2k26.jpg"
import doctorStrangeImg from "../../assets/images/doctorStrange.jpg"
import mandoXboxImg from "../../assets/images/mandoXbox.webp"
import summerSaleImg from "../../assets/images/summerSale.png"
import "./Offers.css";
import { FaStar } from "react-icons/fa";
import { useCart } from "../../context/useCart";
import fireIcon from "../../assets/icons/fireIcon.svg";

const offerProducts = [
  {
    id: 1,
    name: "Marvel's Spider-Man: Miles Morales (PS5)",
    price: 119.90,
    image: spidermanImg,
    rating: 4,
  },
  {
    id: 2,
    name: "WWE 2K26 (PS5)",
    price: 299.90,
    image: wwe2k26Img,
    rating: 4,
  },
  {
    id: 3,
    name: "Doctor Strange Funko Pop",
    price: 59.90,
    image: doctorStrangeImg,
    rating: 5,
  },
  {
    id: 4,
    name: "Mando Xbox wireless gold shadow",
    price: 299.90,
    image: mandoXboxImg,
    rating: 4,
  },
];

function Offers() {

  const { addToCart } = useCart();

  return (
    <section className="offers">
      <h2 className="offers-title"><img src={fireIcon} alt=""/> Ofertas</h2>
      <div className="offers-banner" style={{ backgroundImage: `url(${summerSaleImg})` }}>
        <h2>SUMMER SALE</h2>
        <p>Hasta 70% de descuento en tus juegos favoritos.</p>
        <Link to="/ofertas" className="pf-btn-primary">Ver promociones</Link>
      </div>

      <div className="offers-grid">
        {offerProducts.map((product) => (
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

export default Offers;