import { Link } from "react-router-dom";
import logo from "../../assets/images/Pixel-Forge-Logo.jpeg";
import "./Footer.css";

const footerLinks = [
  {
    title: "Políticas y condiciones de uso",
    links: [
      { label: "Términos y condiciones", to: "#" },
      { label: "Política de privacidad", to: "#" },
    ],
  },
  {
    title: "Nuestras Tiendas",
    links: [
      { label: "Ubicaciones", to: "#" },
      { label: "Horarios de atención", to: "#" },
    ],
  },
  {
    title: "Redes Sociales",
    links: [
      { label: "Instagram", to: "#" },
      { label: "Facebook", to: "#" },
      { label: "TikTok", to: "#" },
    ],
  },
  {
    title: "Contacto",
    links: [
      { label: "Escríbenos", to: "#" },
      { label: "Preguntas frecuentes", to: "#" },
    ],
  },
];

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-logo">
          <Link to="/">
            <img src={logo} alt="Pixel Forge logo" />
          </Link>
        </div>

        <div className="footer-columns">
          {footerLinks.map((column) => (
            <div className="footer-column" key={column.title}>
              <h4>{column.title}</h4>
              <ul>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.to}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="footer-bottom">
        <p>©Pixel Forge, 2026. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}

export default Footer;