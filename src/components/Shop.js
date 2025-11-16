import React, { useState, useMemo } from "react";
import products from "../data/products";
import ProductCard from "./ProductCard";
import Modal from "./Modal";
import "./components.css";

export default function Shop({ onAddToCart }) {
  const [preview, setPreview] = useState(null);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("name");

  const filtered = useMemo(() => {
    let result = products.filter(
      (p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase())
    );

    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }
    return result;
  }, [search, sortBy]);

  return (
    <main className="page-container">
      <h1 className="page-title">Shop</h1>

      <div className="shop-controls">
        <input
          type="text"
          placeholder="Search tote bags..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
          aria-label="Search products"
        />
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="filter-select"
          aria-label="Sort by"
        >
          <option value="name">Sort by Name</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <p className="no-results">
          No tote bags found. Try a different search.
        </p>
      ) : (
        <div className="grid shop-grid">
          {filtered.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onPreview={setPreview}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}

      <Modal
        open={!!preview}
        onClose={() => setPreview(null)}
        title={preview?.name}
      >
        {preview && (
          <div className="preview-content">
            <img src={preview.image} alt={preview.name} loading="lazy" />
            <p className="muted">{preview.description}</p>
            <div className="preview-actions">
              <div className="price">₦{preview.price.toLocaleString()}</div>
            </div>
          </div>
        )}
      </Modal>
    </main>
  );
}
