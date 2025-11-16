import React, { useEffect } from "react";
import "./components.css";

export default function BackToTop() {
  useEffect(() => {
    const btn = document.querySelector(".back-to-top");
    if (!btn) return;

    const handleScroll = () => {
      if (window.scrollY > 300) {
        btn.classList.add("show");
      } else {
        btn.classList.remove("show");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      className="back-to-top"
      onClick={scrollToTop}
      title="Back to top"
      aria-label="Back to top"
    >
      ↑
    </button>
  );
}
