import { notFound } from "next/navigation";
import BlogCards from "@/components/BlogCards";
import { TOTAL_PAGES } from "@/data/blog-cards";

export const dynamicParams = false;
// pages 2..N (page 1 lives at /blog-grid-view/)
export const generateStaticParams = () =>
  Array.from({ length: Math.max(TOTAL_PAGES - 1, 0) }, (_, i) => ({ n: String(i + 2) }));

export async function generateMetadata({ params }) {
  const { n } = await params;
  return { title: `Blogs – Page ${n} – Jainam Enterprises`, alternates: { canonical: `/blog-grid-view/page/${n}/` } };
}

export default async function BlogPage({ params }) {
  const { n } = await params;
  const page = Number(n);
  if (!Number.isInteger(page) || page < 2 || page > TOTAL_PAGES) notFound();
  return <BlogCards page={page} />;
}
