import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

const Nav= () => {
  const favoriteCount = JSON.parse(
    localStorage.getItem("favorites") || "[]"
  ).length;

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        🍔 FoodFusion
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/favorites">
          Favorites ❤️ ({favoriteCount})
        </Link>

        <ThemeToggle />
      </div>
    </nav>
  );
};

export default Nav;