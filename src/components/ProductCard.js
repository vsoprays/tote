import React, { useState, useContext, useRef, useEffect } from "react";
import { CartContext } from "../context/CartContext";
import "./components.css";

export default function ProductCard({ product, onPreview, onAddToCart }) {
  const [qty, setQty] = useState(1);
  const { addItem, removeItem } = useContext(CartContext);
  const ref = useRef();

  // fade-in-up on scroll
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add("animate-in");
            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  function addToCart() {
    addItem(product, Number(qty));
    if (onAddToCart) onAddToCart(`${product.name} added to cart!`);
    setQty(1);
  }

  function removeFromCart() {
    removeItem(product.id);
    if (onAddToCart) onAddToCart(`${product.name} removed from cart!`);
  }

  return (
    <article className="product-card shop-card" ref={ref}>
      <div className="img-wrap">
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
          loading="lazy"
        />
        <div className="img-overlay">
          <button
            className="btn ghost"
            onClick={() => onPreview && onPreview(product)}
          >
            Preview
          </button>
        </div>
      </div>

      <div className="product-body">
        <h3 className="product-title">{product.name}</h3>
        <p className="muted product-desc">{product.description}</p>
        <div className="product-footer">
          <div className="price">₦{product.price.toLocaleString()}</div>
          <div className="product-actions">
            <input
              type="number"
              min="1"
              value={qty}
              onChange={(e) => setQty(e.target.value)}
              className="qty-input small"
            />
            <button className="btn btn-add" onClick={addToCart}>
              Add to Cart
            </button>
            <button className="btn btn-remove" onClick={removeFromCart}>
              Remove
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
