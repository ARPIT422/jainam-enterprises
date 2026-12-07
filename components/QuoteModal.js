"use client";
import { useEffect } from "react";
import QuoteForm from "./QuoteForm";

export default function QuoteModal({ product, onClose }) {
  useEffect(() => {
    const k = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [onClose]);
  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="qt" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        <button className="x" onClick={onClose} aria-label="Close">✕</button>
        <h2 id="qt">Get Best Quote</h2>
        <div className="qprod">
          {product.images[0] ? <img src={product.images[0]} alt="" /> : <span className="ph">{product.name[0]}</span>}
          <div><small>Requirement for</small><strong>{product.name}</strong></div>
        </div>
        <QuoteForm product={product} compact />
      </div>
    </div>
  );
}
