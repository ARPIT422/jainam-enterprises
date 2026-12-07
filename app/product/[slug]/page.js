import Link from "next/link";
import { notFound } from "next/navigation";
import ProductView from "@/components/ProductView";
import { PRODUCTS, getProduct } from "@/data/products";
import { SITE } from "@/data/site";

export const dynamicParams = false;
export const generateStaticParams = () => PRODUCTS.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  const desc = (p.intro || `${p.name} – available from Jainam Enterprises, Bhayandar west Thane.`).slice(0, 158);
  return {
    title: `${p.name} – Jainam Enterprises`,
    description: desc,
    alternates: { canonical: `/product/${p.slug}/` },
    openGraph: { type: "website", title: `${p.name} – Jainam Enterprises`, description: desc, images: p.images[0] ? [p.images[0]] : undefined },
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const ld = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.intro || undefined,
    image: p.images,
    sku: p.slug,
    brand: { "@type": "Brand", name: SITE.name },
    url: `${SITE.url}/product/${p.slug}/`,
  };
  return (
    <div className="wrap product-page">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Jainam Enterprises</Link> / <Link href="/shop/">Products</Link> / <span>{p.name}</span>
      </nav>
      <ProductView p={p} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </div>
  );
}
