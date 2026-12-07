import Link from "next/link";
import { CARDS, PER_PAGE, TOTAL_PAGES, pageHref } from "@/data/blog-cards";

export default function BlogCards({ page = 1 }) {
  const items = CARDS.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const pages = Array.from({ length: TOTAL_PAGES }, (_, i) => i + 1);
  return (
    <>
      <header className="page-banner">
        <div className="wrap"><h1>Blogs</h1></div>
      </header>
      <section className="wrap blog-grid">
        {items.map((p) => (
          <article key={p.slug} className="post">
            <time dateTime={p.iso}>{p.date}</time>
            <span className="cat">{p.category}</span>
            <h2>
              {p.external
                ? <a href={p.url} target="_blank" rel="noopener noreferrer">{p.title}</a>
                : <a href={p.url}>{p.title}</a>}
            </h2>
            <p className="by">by {p.author}</p>
          </article>
        ))}
      </section>
      {TOTAL_PAGES > 1 && (
        <nav className="wrap pager" aria-label="Blog pages">
          {page > 1 && <Link className="pg" href={pageHref(page - 1)}>← Previous</Link>}
          {pages.map((n) => (
            <Link key={n} className="pg" href={pageHref(n)} aria-current={n === page ? "page" : undefined}>{n}</Link>
          ))}
          {page < TOTAL_PAGES && <Link className="pg next" href={pageHref(page + 1)}>Next Page →</Link>}
        </nav>
      )}
    </>
  );
}
