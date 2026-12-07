"use client";
import { useRef, useState } from "react";
import { PRODUCTS } from "@/data/products";
import { SITE } from "@/data/site";

/* No backend yet: the enquiry is sent through WhatsApp or the visitor's email app. */
export default function QuoteForm({ product, compact = false }) {
  const form = useRef(null);
  const [sent, setSent] = useState("");

  const message = () => {
    const f = Object.fromEntries(new FormData(form.current));
    const prod = product ? product.name : f.product || "General enquiry";
    const lines = [
      "Hiii, I need a quotation.",
      "",
      `Product: ${prod}`,
      f.qty ? `Quantity: ${f.qty} ${f.unit}` : "",
      f.message ? `Requirement: ${f.message}` : "",
      "",
      `Name: ${f.name}`,
      `Mobile: ${f.phone}`,
      f.email ? `Email: ${f.email}` : "",
      f.company ? `Company: ${f.company}` : "",
      product ? `${SITE.url}/product/${product.slug}/` : "",
    ];
    return { prod, text: lines.filter((l, i) => l || lines[i - 1]).join("\n") };
  };
  const send = (how) => {
    if (!form.current.reportValidity()) return;
    const { prod, text } = message();
    const url = how === "wa"
      ? `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`
      : `mailto:${SITE.email}?subject=${encodeURIComponent("Quotation request – " + prod)}&body=${encodeURIComponent(text)}`;
    window.open(url, how === "wa" ? "_blank" : "_self", "noopener");
    setSent(how === "wa" ? "Opening WhatsApp with your enquiry…" : "Opening your email app with your enquiry…");
  };

  return (
    <form ref={form} className={"qf" + (compact ? " compact" : "")} onSubmit={(e) => { e.preventDefault(); send("wa"); }}>
      {!product && (
        <label className="full">Product
          <select name="product" defaultValue="">
            <option value="">Select a product (optional)</option>
            {PRODUCTS.map((p) => <option key={p.slug} value={p.name}>{p.name}</option>)}
          </select>
        </label>
      )}
      <label>Your name *<input name="name" required autoComplete="name" /></label>
      <label>Mobile number *<input name="phone" required type="tel" inputMode="tel" pattern="[0-9+\s\-]{8,15}" autoComplete="tel" placeholder="+91" /></label>
      <label>Email<input name="email" type="email" autoComplete="email" /></label>
      <label>Company<input name="company" autoComplete="organization" /></label>
      <div className="full qty-row">
        <label>Quantity<input name="qty" type="number" min="1" inputMode="numeric" /></label>
        <label>Unit
          <select name="unit" defaultValue="Kg">
            <option>Kg</option><option>Ton</option><option>Litre</option><option>Drum</option><option>Bag</option><option>Piece</option>
          </select>
        </label>
      </div>
      <label className="full">Message / requirement
        <textarea name="message" rows={compact ? 3 : 4} placeholder="Grade, packaging, delivery location…" />
      </label>
      <div className="full actions">
        <button type="submit" className="btn wa">Send on WhatsApp</button>
        <button type="button" className="btn ghost" onClick={() => send("mail")}>Send by Email</button>
      </div>
      {sent && <p className="full sent" role="status">{sent}</p>}
    </form>
  );
}
