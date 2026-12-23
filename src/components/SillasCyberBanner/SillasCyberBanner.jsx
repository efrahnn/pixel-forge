import cyberBannerImg from "../../assets/images/cyberBanner.png";
import "./SillasCyberBanner.css";

function SillasCyberBanner() {
  return (
    <div className="sillas-cyber-banner">
      <img
        src={cyberBannerImg}
        alt="Lo mejor del Cyber en fiestas"
        className="sillas-banner-img"
      />
    </div>
  );
}

export default SillasCyberBanner;
