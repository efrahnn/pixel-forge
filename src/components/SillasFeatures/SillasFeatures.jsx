import { FaStore, FaShieldAlt } from "react-icons/fa";
import "./SillasFeatures.css";
import { MdStar } from "react-icons/md";

function SillasFeatures() {
  return (
    <div className="sillas-features">
      <div className="sillas-feature-item">
        <FaStore />
        <span>Retiro gratis en tiendas</span>
      </div>
      <div className="sillas-feature-item">
        <MdStar />
        <span>1 año de garantía</span>
      </div>
      <div className="sillas-feature-item">
        <FaShieldAlt />
        <span>Pagos seguros y protegidos</span>
      </div>
    </div>
  );
}

export default SillasFeatures;
