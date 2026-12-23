import { useState, useEffect } from "react";
import "./SillasHero.css";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import heroBanner1 from "../../assets/images/sillaHeroBanner1.png";
import heroBanner2 from "../../assets/images/sillaHeroBanner2.png";
import heroBanner3 from "../../assets/images/sillaHeroBanner3.png";
import heroBanner4 from "../../assets/images/sillaHeroBanner4.png";

const heroSlides = [
  { id: 1, image: heroBanner1 },
  { id: 2, image: heroBanner2 },
  { id: 3, image: heroBanner3 },
  { id: 4, image: heroBanner4 },
];

function SillasHero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () =>
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      className="sillas-hero"
      style={{ backgroundImage: `url(${heroSlides[currentSlide].image})` }}
    >
      <button className="hero-arrow hero-arrow-left" onClick={prevSlide}>
        <FaChevronLeft />
      </button>
      <div className="hero-dots">
        {heroSlides.map((slide, i) => (
          <span
            key={slide.id}
            className={`dot ${i === currentSlide ? "active" : ""}`}
            onClick={() => setCurrentSlide(i)}
          />
        ))}
      </div>
      <button className="hero-arrow hero-arrow-right" onClick={nextSlide}>
        <FaChevronRight />
      </button>
    </section>
  );
}

export default SillasHero;
