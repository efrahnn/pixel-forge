import "./Brands.css";
import ps5Logo from "../../assets/images/ps5Logo.png";
import xboxLogo from "../../assets/images/xboxLogo.jpg";
import hyperxLogo from "../../assets/images/hyperxLogo.jpg";
import corsairLogo from "../../assets/images/corsairLogo.png";
import nintendoLogo from "../../assets/images/nintendoLogo.webp";
import logitechLogo from "../../assets/images/logitechLogo.png";
import razerLogo from "../../assets/images/razerLogo.png";
import { FaTags } from "react-icons/fa";

const brands = [
  { id: 1, name: "PlayStation", logo: ps5Logo },
  { id: 2, name: "Xbox", logo: xboxLogo },
  { id: 3, name: "HyperX", logo: hyperxLogo },
  { id: 4, name: "Corsair", logo: corsairLogo },
  { id: 5, name: "Nintendo", logo: nintendoLogo },
  { id: 6, name: "Logitech", logo: logitechLogo },
  { id: 7, name: "Razer", logo: razerLogo },
]; 


function Brands() {
  return (
    <section className="brands">
      <h2 className="brands-title"><FaTags /> Nuestras marcas</h2>

      <div className="brands-grid">
        {brands.map((brand) => (
          <div className="brand-card" key={brand.id}>
            <img src={brand.logo} alt={brand.name} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Brands;
