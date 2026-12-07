import { POSTS } from "@/data/posts";

export const metadata = {
  title: "Blogs – Jainam Enterprises",
  alternates: { canonical: "/blog-grid-view/" },
};

export default function Blogs() {
  return (
    <>
      <header className="page-banner">
        <div className="wrap"><h1>Blogs</h1></div>
      </header>
      <section className="wrap blog-grid">
        {POSTS.map((p) => (
          <article key={p.slug} className="post">
            <time dateTime={p.iso}>{p.date}</time>
            <span className="cat">{p.category}</span>
            <h2><a href={p.url}>{p.title}</a></h2>
            <p className="by">by {p.author}</p>
          </article>
        ))}
      </section>
    </>
  );
}
