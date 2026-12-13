
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { cartCount } = useCart();

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        Go-Local
      </Link>

      <div className="location">📍 Kolkata</div>

      <div className="nav-search">
        🔍
        <input placeholder="Search products, shops, food..." />
      </div>

      <Link to="/explore" className="nav-link">
        Explore
      </Link>

      <Link to="/cart" className="nav-link">
        🛒 Cart ({cartCount})
      </Link>

      <Link to="/login" className="login-btn">
        Login
      </Link>
    </nav>
  );
}

export default Navbar;
