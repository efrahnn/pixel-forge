import SillasProductCard from "../SillasProductCard/SillasProductCard";
import "./SillasProductGrid.css";

function SillasProductGrid({ titulo, icon, productos, onAddToCart, className = "sillas-products" }) {
  return (
    <section className={className}>
      <h2 className="sillas-section-title">
        {icon} {titulo}
      </h2>
      <div className="sillas-grid">
        {productos.map((p) => (
          <SillasProductCard key={p.id} product={p} onAddToCart={onAddToCart} />
        ))}
      </div>
    </section>
  );
}

export default SillasProductGrid;
