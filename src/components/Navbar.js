import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import "./components.css";

export default function Navbar() {
  const { itemsCount } = useContext(CartContext);
  const [menuOpen, setMenuOpen] = useState(false);

  function toggleMenu() {
    const newState = !menuOpen;
    setMenuOpen(newState);
    if (newState) {
      setTimeout(() => setMenuOpen(false), 1500);
    }
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <nav className="ttb-nav">
      <div className="nav-left">
        <Link to="/" className="brand" onClick={closeMenu}>
          <img src="./logo.jpg" alt="TTB Logo" />{" "}
          <span className="ttb-muted">TouchTote</span>
        </Link>
      </div>
      <div className={`nav-right ${menuOpen ? "active" : ""}`}>
        <Link to="/" onClick={closeMenu}>
          Home
        </Link>
        <Link to="/shop" onClick={closeMenu}>
          Shop
        </Link>
        <Link to="/about" onClick={closeMenu}>
          About
        </Link>
        <Link to="/cart" className="cart-link" onClick={closeMenu}>
          Cart
          {itemsCount > 0 && <span className="cart-badge">{itemsCount}</span>}
        </Link>
        <Link to="/contact" onClick={closeMenu}>
          Contact
        </Link>
      </div>
      <button
        className={`nav-mobile-toggle ${menuOpen ? "active" : ""}`}
        onClick={toggleMenu}
        aria-expanded={menuOpen}
        aria-label="Toggle navigation menu"
      >
        ☰
      </button>
    </nav>
  );
}
