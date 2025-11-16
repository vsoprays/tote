import React from "react";
import "./components.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
         <img src="./logo.jpg" alt="TTB Logo" />{" "}
          <span className="ttb-muted">TouchTote</span>
        </div>
        <div className="footer-links">
          <a href="/shop">Shop</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
        </div>
        <div className="footer-copy">
          © {new Date().getFullYear()} TouchTote — Eco-Friendly Tote Bags (Vsopray)
        </div>
      </div>
    </footer>
  );
}
