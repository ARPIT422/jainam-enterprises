"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { BRANDS, U } from "@/data/site";

const NAMES = ["BASF", "Godrej", "Clariant", "Adani Wilmar", "Aditya Birla Grasim", "GACL", "Tata Chemicals", "Galaxy", "PSPL", "Focla Group", "SK Group", "Indo Amines Limited"];
const N = BRANDS.length, CLONES = 4;

/* Same behaviour as the Elementor/Swiper carousel: 4 logos, autoplay every 1s,
   0.5s slide, infinite loop, pause on hover, arrows + dots. */
export default function BrandCarousel() {
  const [i, setI] = useState(0);
  const [anim, setAnim] = useState(true);
  const paused = useRef(false);

  const go = useCallback((to) => { setAnim(true); setI(to); }, []);
  const next = useCallback(() => go(i + 1), [go, i]);
  const prev = () => {
    if (i > 0) return go(i - 1);
    setAnim(false); setI(N);
    requestAnimationFrame(() => requestAnimationFrame(() => go(N - 1)));
  };

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => { if (!paused.current) next(); }, 1500);
    return () => clearInterval(t);
  }, [next]);

  const onEnd = () => { if (i >= N) { setAnim(false); setI(i - N); } };
  const items = [...BRANDS, ...BRANDS.slice(0, CLONES)];

  return (
    <section className="brands2" onMouseEnter={() => (paused.current = true)} onMouseLeave={() => (paused.current = false)} onFocus={() => (paused.current = true)} onBlur={() => (paused.current = false)}>
      <h2>We specialize in dealing with brands</h2>
      <div className="wrap car" role="region" aria-roledescription="carousel" aria-label="Brands we deal with">
        <button className="arrow l" onClick={prev} aria-label="Previous slide">‹</button>
        <div className="view">
          <ul style={{ transform: `translateX(calc(-${i} * 100% / var(--per)))`, transition: anim ? "transform .5s ease" : "none" }} onTransitionEnd={onEnd}>
            {items.map(([, s], k) => (
              <li key={k} aria-hidden={k >= N ? "true" : undefined}>
                <img src={U + s} alt={k < N ? NAMES[k] : ""} loading="lazy" />
              </li>
            ))}
          </ul>
        </div>
        <button className="arrow r" onClick={next} aria-label="Next slide">›</button>
        <div className="dots">
          {BRANDS.map((_, k) => (
            <button key={k} className={k === i % N ? "on" : ""} onClick={() => go(k)} aria-label={`Go to slide ${k + 1}`} aria-current={k === i % N ? "true" : undefined} />
          ))}
        </div>
      </div>
    </section>
  );
}
