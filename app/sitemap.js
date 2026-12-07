import { PRODUCTS } from "@/data/products";
import { POSTS } from "@/data/posts";
import { SITE } from "@/data/site";
export const dynamic = "force-static";
export default function sitemap() {
  const pages = ["/", "/about-us/", "/shop/", "/blog-grid-view/", "/contact-us/"].map((p) => ({ url: SITE.url + p }));
  return [...pages, ...PRODUCTS.map((p) => ({ url: `${SITE.url}/product/${p.slug}/` })), ...POSTS.map((p) => ({ url: `${SITE.url}${p.url}` }))];
}
