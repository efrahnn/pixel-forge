import { useSearchParams } from "react-router-dom";
import { FaChair, FaMedal } from "react-icons/fa";
import { useCart } from "../../context/useCart";
import { productos, nuevosLanzamientos, masVendido } from "../../data/sillasData";
import SillasHero from "../../components/SillasHero/SillasHero";
import SillasFeatures from "../../components/SillasFeatures/SillasFeatures";
import SillasProductGrid from "../../components/SillasProductGrid/SillasProductGrid";
import SillasBrands from "../../components/SillasBrands/SillasBrands";
import SillasCyberBanner from "../../components/SillasCyberBanner/SillasCyberBanner";
import SillasDeliveryBanner from "../../components/SillasDeliveryBanner/SillasDeliveryBanner";

function SillasGamerPage() {
  const { addToCart } = useCart();
  const [searchParams, setSearchParams] = useSearchParams();
  const marcaActiva = searchParams.get("marca") || null;

  const filtrar = (lista) =>
    marcaActiva ? lista.filter((p) => p.marca === marcaActiva) : lista;

  const handleMarcaChange = (marca) => {
    if (marca) {
      setSearchParams({ marca });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div className="sillas-page">
      <SillasHero />
      <SillasFeatures />

      <SillasProductGrid
        titulo="Productos"
        icon={<FaChair />}
        productos={filtrar(productos)}
        onAddToCart={addToCart}
        className="sillas-products"
      />

      <SillasCyberBanner />

      <SillasProductGrid
        titulo="Nuevos Lanzamientos"
        icon={<FaMedal />}
        productos={filtrar(nuevosLanzamientos)}
        onAddToCart={addToCart}
        className="sillas-new-releases"
      />

      <SillasBrands marcaActiva={marcaActiva} onMarcaChange={handleMarcaChange} />

      <SillasDeliveryBanner />

      <SillasProductGrid
        titulo="Lo más vendido"
        productos={filtrar(masVendido)}
        onAddToCart={addToCart}
        className="sillas-most-sold"
      />
    </div>
  );
}

export default SillasGamerPage;
