import corsairLogo from "../../assets/images/corsairLogo.png";
import "./SillasBrands.css";
import thunderX3Logo from "../../assets/images/thunderX3Logo.png";
import razerLogo from "../../assets/images/razerLogo.png";

function SillasBrands({ marcaActiva, onMarcaChange }) {
  const toggle = (marca) =>
    onMarcaChange(marcaActiva === marca ? null : marca);

  return (
    <section className="sillas-brands">
      <h2 className="sillas-section-title">Marcas Aliadas</h2>
      <div className="sillas-brands-grid">
        <div
          className={`sillas-brand-card sillas-brand-clickable ${
            marcaActiva === "corsair" ? "sillas-brand-active" : ""
          }`}
          onClick={() => toggle("corsair")}
        >
          <img src={corsairLogo} alt="Corsair" className="logo-invert" />
        </div>

        <div
          className={`sillas-brand-card sillas-brand-clickable ${
            marcaActiva === "thunderx3" ? "sillas-brand-active" : ""
          }`}
          onClick={() => toggle("thunderx3")}
        >
          <img src={thunderX3Logo} alt="ThunderX3" className="logo-screen" />
        </div>

        <div
          className={`sillas-brand-card sillas-brand-clickable ${
            marcaActiva === "razer" ? "sillas-brand-active" : ""
          }`}
          onClick={() => toggle("razer")}
        >
          <img src={razerLogo} alt="Razer" className="logo-screen" />
        </div>
      </div>
    </section>
  );
}

export default SillasBrands;
