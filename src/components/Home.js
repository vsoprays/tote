import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import products from "../data/products";
import Modal from "./Modal";
import { CartContext } from "../context/CartContext";
import "./components.css";

export default function Home() {
  const [preview, setPreview] = useState(null);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const { addItem } = useContext(CartContext);

  const featured = products.slice(0, 6);

  const testimonials = [
    {
      name: "Amaka",
      rating: 5,
      text: "Beautiful quality! Love my TTB tote — soft, sturdy and stylish!",
    },
    {
      name: "Dayond",
      rating: 5,
      text: "Fast delivery! Great quality. Highly recommend.",
    },
    {
      name: "Chi",
      rating: 5,
      text: "Perfect everyday bag. So many compliments!",
    },
    {
      name: "Damilola",
      rating: 5,
      text: "Excellent craftsmanship. Best investment!",
    },
    {
      name: "Esther",
      rating: 5,
      text: "Worth every naira. Super durable!",
    },
    {
      name: "Mrs Yinka",
      rating: 5,
      text: "Professional quality. Highly satisfied!",
    },
  ];

  useEffect(() => {
    const t = setInterval(
      () => setTestimonialIndex((i) => (i + 1) % testimonials.length),
      4500
    );
    return () => clearInterval(t);
  }, [testimonials.length]);

  function openPreview(p) {
    setPreview(p);
  }

  function addAndClose(p) {
    addItem(p, 1);
    setPreview(null);
  }

  return (
    <div>
      <section className="hero hero-modern">
        <div className="hero-inner">
          <div className="hero-text">
            <h1>TouchToteBag</h1>
            <p className="hero-sub">Eco-Friendly Tote Bags for Every Style.</p>
            <div className="hero-ctas">
              <Link to="/shop" className="btn large">
                Shop Collections
              </Link>
              <Link to="/about" className="btn ghost large">
                Learn More
              </Link>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-banner">
              <img src={featured[0].image} alt={featured[0].name} />
            </div>
          </div>
        </div>
      </section>

      <main className="page-container">
        <section className="featured">
          <h2>Featured Collections</h2>
          <div className="grid collections-grid">
            {featured.map((p) => (
              <div key={p.id} className="collection-card">
                <img src={p.image} alt={p.name} />
                <div className="collection-body">
                  <h4>{p.name}</h4>
                  <div className="collection-actions">
                    <button className="btn" onClick={() => openPreview(p)}>
                      Preview
                    </button>
                    <button className="btn ghost" onClick={() => addItem(p, 1)}>
                      Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="why">
          <h2>Why Choose Our Tote Bags?</h2>
          <div className="why-grid">
            <div className="why-card">
              <div className="why-ic">♻️</div>
              <h4>Eco-friendly</h4>
            </div>
            <div className="why-card">
              <div className="why-ic">🔨</div>
              <h4>Durable</h4>
            </div>
            <div className="why-card">
              <div className="why-ic">✨</div>
              <h4>Stylish</h4>
            </div>
            <div className="why-card">
              <div className="why-ic">💸</div>
              <h4>Affordable</h4>
            </div>
          </div>
        </section>

        <section className="testimonials">
          <h2>What Customers Say</h2>
          <div className="testi-slider">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className={`testi-item ${
                  i === testimonialIndex ? "active" : ""
                }`}
              >
                <div className="testi-stars">{"⭐".repeat(t.rating)}</div>
                <blockquote className="testi-quote">
                  <p>"{t.text}"</p>
                  <cite>— {t.name}</cite>
                </blockquote>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Modal
        open={!!preview}
        onClose={() => setPreview(null)}
        title={preview?.name}
      >
        {preview && (
          <div className="preview-content">
            <img src={preview.image} alt={preview.name} />
            <p className="muted">{preview.description}</p>
            <div className="preview-actions">
              <div className="price">₦{preview.price.toLocaleString()}</div>
              <button className="btn" onClick={() => addAndClose(preview)}>
                Add to Cart
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
