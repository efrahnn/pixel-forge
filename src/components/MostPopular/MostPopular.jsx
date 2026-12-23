import { useState } from "react";
import { FaChevronLeft, FaChevronRight, FaStar } from "react-icons/fa";
import { useCart } from "../../context/useCart";
import "./MostPopular.css";
import gtaImg from "../../assets/images/gta5.jpg"
import marvelRivalsImg from "../../assets/images/marvelRivals.jpg"
import ufc6Img from "../../assets/images/ufc6.jpg"
import sonicImg from "../../assets/images/sonicFrontiers.webp"
import redDeadRedemptionImg from "../../assets/images/redDeadRedemption.jpg"
import marvelTokonImg from "../../assets/images/marvelTokon.jpg"
import starIcon from "../../assets/icons/starIcon.svg";

const popularGames = [
  { id: 1, name: "Grand Theft Auto V", price: 64.90, image: gtaImg, rating: 5 },
  { id: 2, name: "Marvel Rivals", price: 0, image: marvelRivalsImg, rating: 4 },
  { id: 3, name: "EA Sports UFC 6", price: 269.90, image: ufc6Img, rating: 4 },
  { id: 4, name: "Sonic Frontiers: Definitive Edition (Nintendo Switch 2)", price: 154.90, image: sonicImg, rating: 5 },
  { id: 5, name: "Red Dead Redemption", price: 139.90, image: redDeadRedemptionImg, rating: 5 },
  { id: 6, name: "Marvel's Tokon: Fighting Souls", price: 289.90, image: marvelTokonImg, rating: 5 },
];

function MostPopular() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { addToCart } = useCart();

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % popularGames.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + popularGames.length) % popularGames.length);
  };
  
  const visibleGames = Array.from({ length: 4 }, (_, i) =>
    popularGames[(currentIndex + i) % popularGames.length]
  );

  return (
    <section className="most-popular">
      <div className="most-popular-header">
        <h2 className="most-popular-title"><img src={starIcon} alt="" /> Más populares</h2>

        <div className="most-popular-arrows">
          <button className="hero-arrow" onClick={prevSlide} aria-label="Anterior">
            <FaChevronLeft />
          </button>
          <button className="hero-arrow" onClick={nextSlide} aria-label="Siguiente">
            <FaChevronRight />
          </button>
        </div>
      </div>

      <div className="most-popular-grid">
        {visibleGames.map((game) => (
          <div className="product-card" key={game.id}>
            <div className="product-image">
              <img src={game.image} alt={game.name} />
            </div>

            <div className="product-info">
              <h3>{game.name}</h3>
              <p className="product-price">
                {game.price === 0 ? "Gratis" : `S/ ${game.price.toFixed(2)}`}
              </p>

              <div className="product-rating">
                {Array.from({ length: 5 }, (_, i) => (
                  <FaStar
                    key={i}
                    className={i < game.rating ? "star-filled" : "star-empty"}
                  />
                ))}
              </div>

              <button className="product-cart" onClick={() => addToCart(game)}>
                Agregar al carrito
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default MostPopular;