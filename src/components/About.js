import React from "react";
import "./components.css";

export default function About() {
  return (
    <main className="page-container">
      <h1 className="page-title">About TouchToteB</h1>
      <p className="muted">
        At TouchToteB we craft eco-friendly, stylish tote bags designed for
        everyday life. We focus on sustainable materials, timeless designs, and
        durable construction.
      </p>
      <section className="why-choose">
        <h2>Our Promise</h2>
        <div className="why-grid">
          <div className="why-card">
            <div className="why-ic">♻️</div>
            <h4>Eco-friendly</h4>
            <p className="muted">
              Sustainably sourced materials and low-waste production.
            </p>
          </div>
          <div className="why-card">
            <div className="why-ic">🔨</div>
            <h4>Durable</h4>
            <p className="muted">
              Reinforced stitching and quality fabrics for long life.
            </p>
          </div>
          <div className="why-card">
            <div className="why-ic">✨</div>
            <h4>Stylish</h4>
            <p className="muted">
              Thoughtful designs that pair well with any outfit.
            </p>
          </div>
          <div className="why-card">
            <div className="why-ic">💸</div>
            <h4>Affordable</h4>
            <p className="muted">Premium feel without the premium price tag.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
