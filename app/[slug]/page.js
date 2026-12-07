import { notFound } from "next/navigation";
import ArticleView from "@/components/ArticleView";
import { POSTS, getPost } from "@/data/posts";
import { getProduct } from "@/data/products";
import { SITE } from "@/data/site";

export const dynamicParams = false;
export const generateStaticParams = () => POSTS.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  const desc = (p.intro[0] || p.title).slice(0, 158);
  return {
    title: `${p.title} – Jainam Enterprises`,
    description: desc,
    alternates: { canonical: p.url },
    openGraph: { type: "article", title: p.title, description: desc, publishedTime: p.iso, images: ["/blog-bg.jpg"] },
  };
}

export default async function Article({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const i = POSTS.indexOf(post);
  const related = [1, 2, 3].map((k) => POSTS[(i + k) % POSTS.length]);
  const product = getProduct(post.product) || null;
  const ld = {
    "@context": "https://schema.org", "@type": "Article", headline: post.title, datePublished: post.iso, dateModified: post.iso,
    author: { "@type": "Person", name: post.author }, publisher: { "@type": "Organization", name: SITE.name, logo: { "@type": "ImageObject", url: SITE.logo } },
    mainEntityOfPage: `${SITE.url}${post.url}`, image: `${SITE.url}/blog-bg.jpg`,
  };
  return (
    <>
      <ArticleView post={post} related={related} product={product} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
