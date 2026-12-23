import cyberpunkHero from "../../assets/images/cyberpunk-hero.png";
import gta6Banner from "../../assets/images/gta-6-banner.png";
import accesoriosGamer3 from "../../assets/images/accesorios-gamer-3.png";
import "./Hero.css"
import { useState, useEffect } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const heroSlides = [
  {
    id: 1,
    title: "Los mejores videojuegos y accesorios gamer",
    image: cyberpunkHero,
  },
  {
    id: 2,
    title: "Los mejores lanzamientos de la temporada",
    image: gta6Banner,
  },
  {
    id: 3,
    title: "Equipa tu setup gamer al mejor precio",
    image: accesoriosGamer3,
  },
];

function Hero() {
  
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  // Auto-play cada 5 segundos
  useEffect(() => {
  const timer = setInterval(() => {
    setCurrent((prev) => (prev + 1) % heroSlides.length);
  }, 5000);
  return () => clearInterval(timer);
}, [])

  return (
   <section
  className="hero"
  style={{ backgroundImage: `url(${heroSlides[current].image})` }}
>
  <button className="hero-arrow hero-arrow-left" onClick={prevSlide}>
  <FaChevronLeft />
  </button>

  <div className="hero-content">
    <h1>{heroSlides[current].title}</h1>
    <div className="hero-buttons">
      <button className="pf-btn-primary">Comprar</button>
      <button className="pf-btn-secondary">Ver Ofertas</button>
    </div>
  </div>

  <button className="hero-arrow hero-arrow-right" onClick={nextSlide}>
  <FaChevronRight />
  </button>

  <div className="hero-dots">
    {heroSlides.map((slide, index) => (
      <span
        key={slide.id}
        className={`dot ${index === current ? "active" : ""}`}
        onClick={() => setCurrent(index)}
      />
    ))}
  </div>
</section>
  );
}

export default Hero;