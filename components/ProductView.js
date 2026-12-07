"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import QuoteModal from "./QuoteModal";
import { PRODUCTS } from "@/data/products";
import { SITE } from "@/data/site";

export default function ProductView({ p, headingLevel = 1, onSelect }) {
  const [i, setI] = useState(0);
  const [quote, setQuote] = useState(false);
  const [zoom, setZoom] = useState(false);
  const [allOpen, setAllOpen] = useState(true);
  const acc = useRef(null);
  const H = `h${headingLevel}`;
  const img = p.images[i];
  const wa = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`Hiii\n\n${p.name}\n\n${SITE.url}/product/${p.slug}/`)}`;
  const at = PRODUCTS.findIndex((x) => x.slug === p.slug);
  const related = [1, 2, 3].map((k) => PRODUCTS[(at + k) % PRODUCTS.length]);

  useEffect(() => {
    if (!zoom) return;
    const k = (e) => e.key === "Escape" && setZoom(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [zoom]);

  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", ((e.clientX - r.left) / r.width) * 100 + "%");
    e.currentTarget.style.setProperty("--y", ((e.clientY - r.top) / r.height) * 100 + "%");
  };
  const toggleAll = () => {
    acc.current?.querySelectorAll("details").forEach((d) => (d.open = !allOpen));
    setAllOpen(!allOpen);
  };

  return (
    <article className="pv">
      <div className="pv-media">
        {img ? (
          <button className="zoom" onMouseMove={move} onClick={() => setZoom(true)} aria-label="Enlarge image">
            <img key={img} src={img} alt={p.name} />
            <span className="zoom-hint" aria-hidden="true">🔍 Hover to zoom · click to enlarge</span>
          </button>
        ) : <div className="ph big" aria-hidden="true">{p.name.slice(0, 1)}</div>}
        {p.images.length > 1 && (
          <div className="thumbs">
            {p.images.map((s, k) => (
              <button key={s} onClick={() => setI(k)} aria-label={`Image ${k + 1}`} aria-pressed={k === i}><img src={s} alt="" /></button>
            ))}
          </div>
        )}
      </div>
      <div className="pv-body">
        <H>{p.name}</H>
        <p className="intro">{p.intro || "Send us an enquiry for specifications, packaging and availability."}</p>
        <div className="buy">
          <button className="btn" onClick={() => setQuote(true)}>Get Best Quote</button>
          <a className="btn wa" href={wa} target="_blank" rel="noopener noreferrer">Order Send On Whatsapp</a>
        </div>
        {p.details.length > 0 && (
          <section className="desc">
            <div className="desc-head">
              <h2>Description</h2>
              <button className="link" onClick={toggleAll}>{allOpen ? "Collapse all" : "Expand all"}</button>
            </div>
            <div className="acc" ref={acc}>
              {p.details.map(([t, d], n) => (
                <details key={t} open>
                  <summary><span className="n">{n + 1}</span><strong>{t}</strong></summary>
                  <p>{d}</p>
                </details>
              ))}
            </div>
          </section>
        )}
      </div>
      <section className="related">
        <h2>Related products</h2>
        <ul>
          {related.map((r) => (
            <li key={r.slug}>
              <Link href={`/product/${r.slug}/`} onClick={onSelect ? (e) => onSelect(e, r) : undefined}>
                {r.images[0] ? <img src={r.images[0]} alt="" /> : <span className="ph">{r.name[0]}</span>}
                <span>{r.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      {quote && <QuoteModal product={p} onClose={() => setQuote(false)} />}
      {zoom && img && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={p.name} onClick={() => setZoom(false)}>
          <button aria-label="Close image">✕</button>
          <img src={img} alt={p.name} />
        </div>
      )}
    </article>
  );
}
