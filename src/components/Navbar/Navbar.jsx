import { useState, useRef, useEffect } from "react";
import { useCart } from "../../context/useCart";
import logo from "../../assets/images/Pixel-Forge-Logo.jpeg";
import { FaSearch, FaUser, FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";
import {Link} from "react-router-dom"
import "./Navbar.css";

const catalogoJuegos = [
  { label: "Acción", to: "#" },
  { label: "Aventura", to: "#" },
  { label: "Role Playing Games", to: "#" },
  { label: "Shooter", to: "#" },
  { label: "Deportes", to: "#" },
  { label: "Carreras", to: "#" },
  { label: "Estrategias", to: "#" },
  { label: "Indie", to: "#" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [catalogoOpen, setCatalogoOpen] = useState(false);
  const [consolasSubOpen, setConsolasSubOpen] = useState(false); 
  const [mandosSubOpen, setMandosSubOpen] = useState(false); 
  const [accesoriosConSubOpen, setAccesoriosConSubOpen] = useState(false); 
  const [perifericosSubOpen, setPerifericosSubOpen] = useState(false); 
  const [coleccionablesOpen, setColeccionablesOpen] = useState(false);
  const [sillasOpen, setSillasOpen] = useState(false);
  const [audioOpen, setAudioOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const coleccionablesRef = useRef(null);
  const sillasRef = useRef(null);
  const audioRef = useRef(null);
  const catalogoRef = useRef(null);
  const consolasSubRef = useRef(null);
  const mandosSubRef = useRef(null);
  const accesoriosConSubRef = useRef(null);
  const perifericosSubRef = useRef(null);
  const navRef = useRef(null);
  const { cartCount } = useCart();
  const dropdownRef = useRef(null);


  useEffect(() => {
    function handleClickOutside(event) {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
      if (catalogoRef.current && !catalogoRef.current.contains(event.target)) {
      setCatalogoOpen(false);
      }
      if (consolasSubRef.current && !consolasSubRef.current.contains(event.target)) {
      setConsolasSubOpen(false);
      }
      if (mandosSubRef.current && !mandosSubRef.current.contains(event.target)) {
      setMandosSubOpen(false);
      }
      if (accesoriosConSubRef.current && !accesoriosConSubRef.current.contains(event.target)) {
      setAccesoriosConSubOpen(false);
      }
      if (perifericosSubRef.current && !perifericosSubRef.current.contains(event.target)) {
      setPerifericosSubOpen(false);
      }
      if (coleccionablesRef.current && !coleccionablesRef.current.contains(event.target)) {setColeccionablesOpen(false)};
      if (sillasRef.current && !sillasRef.current.contains(event.target)) {setSillasOpen(false)};
      if (audioRef.current && !audioRef.current.contains(event.target)) {setAudioOpen(false)};
    }

    document.addEventListener("mousedown", handleClickOutside);


    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header-container">
      <div className="logo">
        <Link to="/">
        <img src={logo} alt="Pixel Forge logo" />
        </Link>
      </div>

      <div className="header-content">
        <div className="offer-banner">
          🔥 PELUCHE FIRE MARIO PARA COLECCIÓN DE NINTENDO....
          A SOLO S/ 104.90 SOLES 😍
        </div>

        <nav className="pf-navbar" ref={navRef}>
          <button
            className="menu-toggle"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>

          <ul className={`links ${menuOpen ? "open" : ""}`}>
           <li className="pf-dropdown" ref={catalogoRef}>
             <div className="pf-dropdown-label">
          <Link to="/categoria/juegos" onClick={closeMenu}>
           Catálogo de juegos
           </Link>
 
         <button
          className="pf-dropdown-arrow"
          onClick={() => setCatalogoOpen(!catalogoOpen)}
          aria-expanded={catalogoOpen}
          aria-label="Mostrar géneros"
         >
          ▾
         </button>
         </div>

         <ul className={`pf-dropdown-menu ${catalogoOpen ? "open" : ""}`}>
          {catalogoJuegos.map((item) => (
          <li key={item.label}>
           <a href={item.to} onClick={(e) => { e.preventDefault(); closeMenu(); }}>
             {item.label}
            </a>
            </li>
           ))}
            </ul>
    </li>

          <li className="pf-dropdown" ref={dropdownRef}>
          <div className="pf-dropdown-label">
          <Link to="/categoria/productos-gaming" onClick={closeMenu}>
           Productos gaming
          </Link>
          <button
          className="pf-dropdown-arrow"
          onClick={() => setDropdownOpen(!dropdownOpen)}
          aria-expanded={dropdownOpen}
          aria-label="Mostrar subcategorías"
          >▾</button>
          </div>

          <ul className={`pf-dropdown-menu ${dropdownOpen ? "open" : ""}`}>
           <li className="pf-dropdown pf-dropdown-nested" ref={consolasSubRef}>
          <div className="pf-dropdown-label">
          <a href="#" onClick={(e) => e.preventDefault()}>Consolas</a>
          <button
          className="pf-dropdown-arrow"
          onClick={() => setConsolasSubOpen(!consolasSubOpen)}
          aria-expanded={consolasSubOpen}
           >
          ▸
          </button>
          </div>

          <ul className={`pf-dropdown-menu pf-dropdown-menu-nested ${consolasSubOpen ? "open" : ""}`}>
           <li><a href="#" onClick={(e) => { e.preventDefault(); closeMenu(); }}>Play Station 5</a></li>
           <li><a href="#" onClick={(e) => { e.preventDefault(); closeMenu(); }}>Nintendo Switch 2</a></li>
           <li><a href="#" onClick={(e) => { e.preventDefault(); closeMenu(); }}>Xbox</a></li>
          </ul>
          </li>
        
<li className="pf-dropdown pf-dropdown-nested" ref={mandosSubRef}>
  <div className="pf-dropdown-label">
    <a href="#" onClick={(e) => e.preventDefault()}>Mandos</a>
    <button
      className="pf-dropdown-arrow"
      onClick={() => setMandosSubOpen(!mandosSubOpen)}
      aria-expanded={mandosSubOpen}
    >
      ▸
    </button>
  </div>

  <ul className={`pf-dropdown-menu pf-dropdown-menu-nested ${mandosSubOpen ? "open" : ""}`}>
    <li><a href="#" onClick={(e) => { e.preventDefault(); closeMenu(); }}>Mandos PS5</a></li>
    <li><a href="#" onClick={(e) => { e.preventDefault(); closeMenu(); }}>Mandos Xbox</a></li>
  </ul>
</li>

<li className="pf-dropdown pf-dropdown-nested" ref={perifericosSubRef}>
  <div className="pf-dropdown-label">
    <a href="#" onClick={(e) => e.preventDefault()}>Periféricos para PC</a>
    <button
      className="pf-dropdown-arrow"
      onClick={() => setPerifericosSubOpen(!perifericosSubOpen)}
      aria-expanded={perifericosSubOpen}
    >
      ▸
    </button>
  </div>

  <ul className={`pf-dropdown-menu pf-dropdown-menu-nested ${perifericosSubOpen ? "open" : ""}`}>
    <li><a href="#" onClick={(e) => { e.preventDefault(); closeMenu(); }}>Teclados</a></li>
    <li><a href="#" onClick={(e) => { e.preventDefault(); closeMenu(); }}>Mouse</a></li>
    <li><a href="#" onClick={(e) => { e.preventDefault(); closeMenu(); }}>Micrófono</a></li>
    <li><a href="#" onClick={(e) => { e.preventDefault(); closeMenu(); }}>Cámara Web</a></li>
  </ul>
</li>


<li className="pf-dropdown pf-dropdown-nested" ref={accesoriosConSubRef}>
  <div className="pf-dropdown-label">
    <a href="#" onClick={(e) => e.preventDefault()}>Accesorios para consola</a>
    <button
      className="pf-dropdown-arrow"
      onClick={() => setAccesoriosConSubOpen(!accesoriosConSubOpen)}
      aria-expanded={accesoriosConSubOpen}
    >
      ▸
    </button>
  </div>

  <ul className={`pf-dropdown-menu pf-dropdown-menu-nested ${accesoriosConSubOpen ? "open" : ""}`}>
    <li><a href="#" onClick={(e) => { e.preventDefault(); closeMenu(); }}>Cargadores</a></li>
    <li><a href="#" onClick={(e) => { e.preventDefault(); closeMenu(); }}>Accesorios PS5</a></li>
    <li><a href="#" onClick={(e) => { e.preventDefault(); closeMenu(); }}>Accesorios Switch</a></li>
  </ul>
</li>
          </ul>
          </li>
          
<li className="pf-dropdown" ref={coleccionablesRef}>
  <div className="pf-dropdown-label">
    <Link to="/categoria/coleccionables" onClick={closeMenu}>Coleccionables</Link>
    <button
      className="pf-dropdown-arrow"
      onClick={() => setColeccionablesOpen(!coleccionablesOpen)}
      aria-expanded={coleccionablesOpen}
    >
      ▾
    </button>
  </div>
  <ul className={`pf-dropdown-menu ${coleccionablesOpen ? "open" : ""}`}>
    <li><a href="#" onClick={(e) => { e.preventDefault(); closeMenu(); }}>Funko Pop</a></li>
    <li><a href="#" onClick={(e) => { e.preventDefault(); closeMenu(); }}>Peluches</a></li>
  </ul>
</li>


<li className="pf-dropdown" ref={sillasRef}>
  <div className="pf-dropdown-label">
    <Link to="/categoria/sillas" onClick={closeMenu}>Sillas gamer</Link>
    <button
      className="pf-dropdown-arrow"
      onClick={() => setSillasOpen(!sillasOpen)}
      aria-expanded={sillasOpen}
    >
      ▾
    </button>
  </div>
  <ul className={`pf-dropdown-menu ${sillasOpen ? "open" : ""}`}>
    <li><Link to="/categoria/sillas?marca=corsair" onClick={closeMenu}>Corsair</Link></li>
    <li><Link to="/categoria/sillas?marca=thunderx3" onClick={closeMenu}>ThunderX3</Link></li>
    <li><Link to="/categoria/sillas?marca=razer" onClick={closeMenu}>Razer</Link></li>
  </ul>
</li>

 
<li className="pf-dropdown" ref={audioRef}>
  <div className="pf-dropdown-label">
    <Link to="/categoria/audio" onClick={closeMenu}>Audio</Link>
    <button
      className="pf-dropdown-arrow"
      onClick={() => setAudioOpen(!audioOpen)}
      aria-expanded={audioOpen}
    >
      ▾
    </button>
  </div>
  <ul className={`pf-dropdown-menu ${audioOpen ? "open" : ""}`}>
    <li><a href="#" onClick={(e) => { e.preventDefault(); closeMenu(); }}>Earbuds</a></li>
    <li><a href="#" onClick={(e) => { e.preventDefault(); closeMenu(); }}>Audífonos de casco</a></li>
    <li><a href="#" onClick={(e) => { e.preventDefault(); closeMenu(); }}>Parlantes Inalámbricos</a></li>
  </ul>
</li>
           <li><Link to="/ofertas" onClick={closeMenu}>Ofertas</Link></li>
           <li><Link to="/lanzamientos" onClick={closeMenu}>Próximos lanzamientos</Link></li>
           <li><Link to="/mas-vendidos" onClick={closeMenu}>Más vendidos</Link></li>
           
</ul>

          
       <div className="actions">
  <div className="search-wrapper">
    <FaSearch onClick={() => setSearchOpen(!searchOpen)} className="search-icon" />
    {searchOpen && (
      <input
        type="text"
        className="search-input"
        placeholder="Buscar productos..."
        autoFocus
      />
    )}
  </div>
        <Link to="/login">
          <FaUser />
        </Link>
        <Link to="/carrito" className="cart-icon-wrapper">
  <FaShoppingCart />
  {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
</Link>
       </div>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;