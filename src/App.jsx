import { Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartProvider";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Home from "./pages/Home/Home";
import SillasGamerPage from "./pages/SillasGamerPage/SillasGamerPage";
import ColeccionablesPage from "./pages/ColeccionablesPage/ColeccionablesPage";
import JuegosPage from "./pages/JuegosPage/JuegosPage";
import ProductosGamingPage from "./pages/ProductosGamingPage/ProductosGamingPage";
import AudioPage from "./pages/AudioPage/AudioPage";
import CartPage from "./pages/CartPage/CartPage";
import LoginPage from "./pages/LoginPage/LoginPage";
import "./index.css";

function App() {
  return (
    <CartProvider>
      <div className="app">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/categoria/coleccionables"
              element={<ColeccionablesPage />}
            />
            <Route path="/categoria/sillas" element={<SillasGamerPage />} />
            <Route path="/categoria/audio" element={<AudioPage />} />
            <Route path="/categoria/juegos" element={<JuegosPage />} />
            <Route
              path="/categoria/productos-gaming"
              element={<ProductosGamingPage />}
            />
            <Route path="/carrito" element={<CartPage />} />
            <Route path="/login" element={<LoginPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </CartProvider>
  );
}

export default App;
