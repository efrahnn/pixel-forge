import { Link, useLocation } from "react-router-dom";
import "./Categories.css";

const categories = [
  { id: 1, label: "Juegos", path: "/categoria/juegos" },
  { id: 2, label: "Productos gaming", path: "/categoria/productos-gaming" },
  { id: 3, label: "Audio", path: "/categoria/audio" },
  { id: 4, label: "Coleccionables", path: "/categoria/coleccionables" },
];

function Categories() {
  const location = useLocation();

  return (
    <section className="categories">
      {categories.map((category) => (
        <Link
          key={category.id}
          to={category.path}
          className={`category-btn ${
            location.pathname === category.path ? "active" : ""
          }`}
        >
          {category.label}
        </Link>
      ))}
    </section>
  );
}

export default Categories;