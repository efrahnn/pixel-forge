import deliveryBannerImg from "../../assets/images/deliveryBanner.png";
import "./SillasDeliveryBanner.css";

function SillasDeliveryBanner() {
  return (
    <div className="sillas-delivery-banner">
      <img
        src={deliveryBannerImg}
        alt="Recibe hoy mismo tu pedido"
        className="sillas-banner-img"
      />
    </div>
  );
}

export default SillasDeliveryBanner;
