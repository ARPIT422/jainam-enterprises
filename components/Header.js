"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { NAV, SITE } from "@/data/site";

export default function Header() {
  const [menu, setMenu] = useState(false);
  const path = usePathname();
  const head = useRef(null);
  // publish the real header height so sticky panels sit right below it
  useEffect(() => {
    const set = () => document.documentElement.style.setProperty("--head", (head.current?.offsetHeight || 140) + "px");
    set();
    const ro = new ResizeObserver(set);
    head.current && ro.observe(head.current);
    return () => ro.disconnect();
  }, []);
  const active = (h) => (h === "/" ? path === "/" : path.startsWith(h.replace(/\/$/, "")));
  return (
    <header className="site-head" ref={head}>
      <div className="bar">
        <Link href="/" className="logo"><img src={SITE.logoWhite || SITE.logo} alt="Jainam Enterprises" height="44" /></Link>
        <nav className={menu ? "open" : ""} aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={active(n.href) ? "page" : undefined} onClick={() => setMenu(false)}>{n.label}</Link>
          ))}
          <a href={SITE.indiamart} target="_blank" rel="noopener noreferrer">IndiaMART</a>
        </nav>
        <button className="burger" onClick={() => setMenu(!menu)} aria-label="Menu" aria-expanded={menu}>☰</button>
      </div>
    </header>
  );
}
