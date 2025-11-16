import React, { useEffect, useState } from "react";
import "./components.css";

export default function Toast({ message, isOpen, duration = 3000, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [isOpen, duration, onClose]);

  return (
    <div className={`ttb-toast ${isOpen ? "show" : ""}`}>
      <div className="toast-content">
        <span className="toast-icon">✓</span>
        <p>{message}</p>
      </div>
    </div>
  );
}
