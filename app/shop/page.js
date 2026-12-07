import ShopBrowser from "@/components/ShopBrowser";
import { PRODUCTS } from "@/data/products";

export const metadata = {
  title: "Shop – Jainam Enterprises",
  alternates: { canonical: "/shop/" },
};

export default function Shop() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: PRODUCTS.map((p, i) => ({
      "@type": "ListItem", position: i + 1, name: p.name, url: `https://jainamenterprises.co.in/product/${p.slug}/`,
    })),
  };
  return (
    <div className="wrap">
      <header className="page-head"><h1>Our Product</h1><p>Showing all {PRODUCTS.length} results</p></header>
      <ShopBrowser products={PRODUCTS} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </div>
  );
}
