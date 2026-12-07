"use client";
import { useEffect, useRef, useState } from "react";

// 5+ Experience, 1k Happy Customer, 172, 112+ (labels exactly as on the live site)
const STATS = [
  { to: 5, suffix: "+", label: "Experience", sec: 2, d: "M10 38a12 12 0 1 1 8-21M30 8l10 10-14 14-8 2 2-8zM8 8v6M5 11h6" },
  { to: 1, suffix: "k", label: "Happy Customer", sec: 1, d: "M6 22h28v16H6zM12 28h4M20 28h4M28 28h4M32 6l8 8M28 10l8 8-10 10" },
  { to: 172, suffix: "", label: "", sec: 2.5, d: "M18 6h12M20 6v12L10 36a4 4 0 0 0 4 6h20a4 4 0 0 0 4-6L28 18V6M14 32h20" },
  { to: 112, suffix: "+", label: "", sec: 2, d: "M16 14a8 8 0 0 1 16 0v4a8 8 0 0 1-16 0zM8 42v-6a8 8 0 0 1 8-8h16a8 8 0 0 1 8 8v6M32 32h8l-2 6h-4z" },
];

function Stat({ s }) {
  const ref = useRef(null);
  const [n, setN] = useState(s.to); // final value in server HTML (good for SEO / no-JS)
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setN(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now(), dur = s.sec * 700;
      const tick = (t) => {
        const k = Math.min(1, (t - t0) / dur);
        setN(Math.round(s.to * k));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [s]);
  return (
    <div ref={ref}>
      <svg viewBox="0 0 48 48" width="60" height="60" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={s.d} /></svg>
      <b>{n}{s.suffix === "+" ? <sup>+</sup> : s.suffix}</b>
      {s.label && <span>{s.label}</span>}
    </div>
  );
}

export default function StatsBand() {
  return (
    <section className="statband">
      <div className="wrap stats4">{STATS.map((s) => <Stat key={s.to} s={s} />)}</div>
    </section>
  );
}
