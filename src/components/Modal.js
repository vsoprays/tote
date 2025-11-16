import React from "react";
import "./components.css";

export default function Modal({ open, onClose, children, title }) {
  if (!open) return null;
  return (
    <div className="ttb-modal-overlay" onClick={onClose}>
      <div className="ttb-modal" onClick={(e) => e.stopPropagation()}>
        <div className="ttb-modal-header">
          {title && <h3>{title}</h3>}
          <button className="modal-close" onClick={onClose}>
            ✕
          </button>
        </div>
        <div className="ttb-modal-body">{children}</div>
      </div>
    </div>
  );
}
