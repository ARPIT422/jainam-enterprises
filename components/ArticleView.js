"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import CommentForm from "./CommentForm";
import { SITE } from "@/data/site";

export default function ArticleView({ post, related, product }) {
  const [pct, setPct] = useState(0);
  const [active, setActive] = useState(post.sections[0]?.id);
  const [copied, setCopied] = useState(false);
  const url = `${SITE.url}${post.url}`;
  const enc = encodeURIComponent;
  const waShare = `https://wa.me/?text=${enc(post.title + "\n" + url)}`;

  useEffect(() => {
    const onScroll = () => {
      const el = document.getElementById("article-body");
      if (!el) return;
      const r = el.getBoundingClientRect();
      setPct(Math.min(100, Math.max(0, ((window.innerHeight * 0.3 - r.top) / r.height) * 100)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-20% 0px -70% 0px" });
    post.sections.forEach((s) => { const n = document.getElementById(s.id); n && io.observe(n); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, [post]);

  const copy = async () => {
    try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch {}
  };

  return (
    <>
      <div className="progress" aria-hidden="true"><i style={{ width: pct + "%" }} /></div>
      <header className="page-banner art-banner">
        <div className="wrap">
          <h1>{post.title}</h1>
          <nav className="crumbs light" aria-label="Breadcrumb">
            <Link href="/">Jainam Enterprises</Link> › <Link href="/blog-grid-view/">Blogs</Link> › <span>{post.category}</span>
          </nav>
        </div>
      </header>

      <div className="wrap art-layout">
        <aside className="toc" aria-label="In this article">
          <p className="toc-h">In this article</p>
          <ol>
            {post.sections.map((s) => (
              <li key={s.id}><a href={`#${s.id}`} className={active === s.id ? "on" : ""}>{s.h}</a></li>
            ))}
          </ol>
          <a className="btn wa toc-cta" href={waShare} target="_blank" rel="noopener noreferrer">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4" /></svg>
            Share on WhatsApp
          </a>
        </aside>

        <article id="article-body" className="art">
          <ul className="art-meta">
            <li><time dateTime={post.iso}>{post.longDate}</time></li>
            <li>{post.author}</li>
            <li>{post.category}</li>
            <li>{post.minutes} min read</li>
          </ul>

          {post.intro.map((t) => <p key={t} className="art-intro">{t}</p>)}

          {post.sections.map((s) => (
            <section key={s.id} id={s.id}>
              <h2>{s.h}</h2>
              {s.blocks.map((b, k) =>
                b.p ? <p key={k}>{b.p}</p> : (
                  <div key={k} className="acc">
                    {(b.ol || b.ul).map(([t, d], n) => (
                      <details key={t} open>
                        <summary><span className="n">{b.ol ? n + 1 : "•"}</span><strong>{t}</strong></summary>
                        <p>{d}</p>
                      </details>
                    ))}
                  </div>
                ))}
            </section>
          ))}

          {!post.sections.length && (
            <p className="art-intro">The full article text is loading from our archive. <a href={post.liveUrl}>Read it on our website</a>.</p>
          )}

          <div className="share">
            <span>Share this article</span>
            <a href={`https://wa.me/?text=${enc(post.title + " " + url)}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a href={`https://www.linkedin.com/shareArticle?mini=true&url=${enc(url)}&title=${enc(post.title)}`} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={`https://twitter.com/intent/tweet/?text=${enc(post.title)}&url=${enc(url)}`} target="_blank" rel="noopener noreferrer">X</a>
            <a href={`https://facebook.com/sharer/sharer.php?u=${enc(url)}`} target="_blank" rel="noopener noreferrer">Facebook</a>
            <button onClick={copy}>{copied ? "Link copied ✓" : "Copy link"}</button>
          </div>


          <CommentForm />
        </article>
      </div>

      <section className="wrap more">
        <h2>More articles</h2>
        <div className="more-grid">
          {related.map((r) => (
            <Link key={r.slug} href={r.url} className="more-card">
              <time dateTime={r.iso}>{r.date}</time>
              <strong>{r.title}</strong>
              <span>Read article →</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
