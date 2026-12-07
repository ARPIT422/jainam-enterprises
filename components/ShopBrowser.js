"use client";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import ProductView from "./ProductView";

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function Hi({ text, q }) {
  if (!q.trim()) return text;
  return text.split(new RegExp(`(${esc(q.trim())})`, "i")).map((t, i) => (i % 2 ? <mark key={i}>{t}</mark> : t));
}

/* List of products only. Click (or ↑/↓ keys) opens image + description in the panel and
   updates the URL to /product/<slug>/. Every item is a real <a href> for crawlers / no-JS. */
export default function ShopBrowser({ products }) {
  const [q, setQ] = useState("");
  const [slug, setSlug] = useState(null);
  const panel = useRef(null);
  const list = useMemo(() => products.filter((p) => p.name.toLowerCase().includes(q.trim().toLowerCase())), [products, q]);
  const active = products.find((p) => p.slug === slug) || products[0]; // first product by default
  const pos = list.findIndex((p) => p.slug === active.slug);

  const open = useCallback((e, p) => {
    if (e && (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1)) return;
    e?.preventDefault();
    history.pushState(null, "", `/product/${p.slug}/`);
    document.title = `${p.name} – Jainam Enterprises`;
    setSlug(p.slug);
  }, []);
  const close = useCallback(() => {
    history.pushState(null, "", "/shop/");
    document.title = "Shop – Jainam Enterprises";
    setSlug(null);
  }, []);
  const step = useCallback((d) => {
    if (!list.length) return;
    const n = pos < 0 ? (d > 0 ? 0 : list.length - 1) : (pos + d + list.length) % list.length;
    open(null, list[n]);
  }, [list, pos, open]);

  useEffect(() => {
    const sync = () => {
      const m = location.pathname.match(/^\/product\/([^/]+)\/?$/);
      setSlug(m ? m[1] : null);
    };
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  useEffect(() => {
    const k = (e) => {
      if (!slug || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || document.querySelector(".modal,.lightbox")) return;
      if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); step(1); }
      else if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
      else if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [slug, step, close]);

  useEffect(() => {
    document.body.classList.toggle("lock", !!slug && matchMedia("(max-width:900px)").matches);
    document.querySelector(".shop-list a[aria-current=true]")?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    return () => document.body.classList.remove("lock");
  }, [active, slug]);

  return (
    <div className="shop">
      <div className="shop-list">
        <label className="search">
          <span className="sr">Search products</span>
          <input type="search" placeholder="Search products" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        <p className="count">{list.length} of {products.length} products</p>
        <ul>
          {list.map((p) => (
            <li key={p.slug}>
              <Link href={`/product/${p.slug}/`} onClick={(e) => open(e, p)} aria-current={p.slug === active.slug ? "true" : undefined}>
                <span className="th">{p.images[0] ? <img src={p.images[0]} alt="" loading="lazy" width="40" height="40" /> : p.name[0]}</span>
                <span className="nm"><Hi text={p.name} q={q} /></span>
              </Link>
            </li>
          ))}
          {!list.length && <li className="none">No product matches “{q}”.</li>}
        </ul>
      </div>
      <div className={"shop-panel" + (slug ? " on" : "")} ref={panel} aria-live="polite">
        {active ? (
          <>
            <div className="panel-bar">
              <button className="close" onClick={close}>← All products</button>
              {pos >= 0 && <span className="pos">{pos + 1} / {list.length}</span>}
              <div className="pn">
                <button onClick={() => step(-1)} aria-label="Previous product">‹ Prev</button>
                <button onClick={() => step(1)} aria-label="Next product">Next ›</button>
              </div>
            </div>
            <ProductView key={active.slug} p={active} headingLevel={2} onSelect={open} />
          </>
        ) : (
          <div className="shop-empty">
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M24 6h16M28 6v18L12 52a4 4 0 0 0 3.5 6h33a4 4 0 0 0 3.5-6L36 24V6"/><path d="M18 42h28"/></svg>
            <p>Select a product to see its image and description.</p>
            <small>Tip: after opening one, use the ↑ ↓ keys to browse.</small>
          </div>
        )}
      </div>
    </div>
  );
}
