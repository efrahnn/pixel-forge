import { useState } from "react";
import switchImg from "../../assets/images/switchDecoration.webp";
import "./Newsletter.css";

function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Suscrito con:", email);
    setSubmitted(true);
    setEmail("");
  }

  return (
    <section className="newsletter">
      <img src={switchImg} alt="" className="newsletter-decoration newsletter-decoration-left" />

      <div className="newsletter-content">
        <h2>¿Quieres estar al tanto de nuestras novedades y productos?</h2>
        <p className="newsletter-subtitle">Súmate a nuestro newsletter</p>

        <form className="newsletter-form" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Ingresa tu correo"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit" className="pf-btn-primary">Suscribir</button>
        </form>

        {submitted && <p className="newsletter-success">¡Gracias por suscribirte! 🎉</p>}

        <p className="newsletter-legal">
          Nos interesa la protección de tu información. Lee acerca de nuestra{" "}
          <a href="#">política de privacidad</a>.
        </p>
      </div>
    </section>
  );
}

export default Newsletter;