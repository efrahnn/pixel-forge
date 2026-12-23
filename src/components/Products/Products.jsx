import mouseImg from "../../assets/images/mouseLogitech.png"
import fc26Img from "../../assets/images/fc26.jpg"
import ps5Img from "../../assets/images/ps5.webp"
import sillaImg from "../../assets/images/sillaCore.jpg"
import narutoImg from "../../assets/images/naruto.jpg"
import funkoBuzzImg from "../../assets/images/funkoBuzz.jpg"
import tecladoImg from "../../assets/images/tecladoUpal.jpg"
import audifonosKittyImg from "../../assets/images/audifonosKitty.jpg"
import { FaStar } from "react-icons/fa";
import "./Products.css";
import { useCart } from "../../context/useCart";
import { FaGamepad } from "react-icons/fa";

const products = [
  {
    id: 1,
    name: "Mouse inalámbrico Logitech",
    price: 149.90,
    image: mouseImg,
    rating: 4,
  },
  {
    id: 2,
    name: "Videojuego FC26 para PS5",
    price: 129.90,
    image: fc26Img,
    rating: 5,
  },
  {
    id: 3,
    name: "Consola PlayStation 5 con lector de discos",
    price: 2799.90,
    image: ps5Img,
    rating: 5,
  },
  {
    id: 4,
    name: "Silla Gamer ThunderX3 Core Smart Modern",
    price: 999.90,
    image: sillaImg,
    rating: 4,
  },
  {
    id: 5,
    name: "Naruto x Boruto: Ultimate Ninja Storm Connections (Xbox)",
    price: 179.90,
    image: narutoImg,
    rating: 4,
  },
  {
    id: 6,
    name: "Funko Pop Disney: Toy Story 5 Buzz Lightyear",
    price: 69.90,
    image: funkoBuzzImg,
    rating: 5,
  },
  {
    id: 7,
    name: "Redragon UcalPro K673WB RGB Teclado Inalámbrico",
    price: 259.90,
    image: tecladoImg,
    rating: 4,
  },
  {
    id: 8,
    name: "Razer Kraken Kitty V3 X Audífonos Multiplataforma 7.1 Rosado",
    price: 289.90,
    image: audifonosKittyImg,
    rating: 5,
  },
];
function Products() {
  
 const { addToCart } = useCart();
  return (
    <section className="products">
      <h2 className="products-title"><FaGamepad /> Productos</h2>

      <div className="products-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <div className="product-image">
              <img src={product.image} alt={product.name} />
            </div>

            <div className="product-info">
              <h3>{product.name}</h3>
              <p className="product-price">S/ {product.price.toFixed(2)}</p>

              <div className="product-rating">
                {Array.from({ length: 5 }, (_, i) => (
                  <FaStar
                    key={i}
                    className={i < product.rating ? "star-filled" : "star-empty"}
                  />
                ))}
              </div>
              <button className="product-cart" onClick={() => addToCart(product)}>Agregar al carrito</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;