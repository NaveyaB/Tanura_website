import { Link } from "react-router-dom";
import { Search, Heart, ShoppingBag, Menu } from "lucide-react";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="tanura-navbar">
      <div className="navbar-inner">

        {/* Logo */}
        <Link to="/" className="nav-logo">
          TANURA<span>.</span>
        </Link>

        {/* Navigation Links */}
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/custom-cake">Custom Cake</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* Icons */}
        <div className="nav-icons">
          <Link to="/search" aria-label="Search" className="nav-icon">
            <Search />
          </Link>

          <Link to="/wishlist" aria-label="Wishlist" className="nav-icon">
            <Heart />
          </Link>

          <Link to="/cart" aria-label="Cart" className="nav-icon cart-icon">
            <ShoppingBag />
            <span className="cart-count">0</span>
          </Link>
        </div>

        {/* Mobile menu icon */}
        <button className="mobile-menu" aria-label="Open menu">
          <Menu />
        </button>

      </div>
    </nav>
  );
}

export default Navbar;