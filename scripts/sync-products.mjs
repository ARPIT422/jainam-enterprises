// Fills data/products.generated.json from the live WordPress product pages.
// Usage: npm install && npm run sync-products
import * as cheerio from "cheerio";
import { writeFileSync, readFileSync } from "node:fs";

const BASE = "https://jainamenterprises.co.in";
const src = readFileSync(new URL("../data/products.js", import.meta.url), "utf8");
const slugs = [...src.matchAll(/\["([a-z0-9-]+)", "/g)].map((m) => m[1])
  .concat([...src.matchAll(/slug: "([a-z0-9-]+)"/g)].map((m) => m[1]));
const full = (u) => u.replace(/-\d+x\d+(\.\w+)$/, "$1");
const out = {};

for (const slug of [...new Set(slugs)]) {
  const res = await fetch(`${BASE}/product/${slug}/`);
  if (!res.ok) { console.warn("skip", slug, res.status); continue; }
  const $ = cheerio.load(await res.text());
  const images = [...new Set($(".woocommerce-product-gallery a[href]").map((_, a) => $(a).attr("href")).get())].map(full);
  const intro = $(".woocommerce-product-details__short-description").text().replace(/\s+/g, " ").trim();
  const details = $("#tab-description li").map((_, li) => {
    const t = $(li).find("strong").first().text().replace(/:$/, "").trim();
    const d = $(li).text().replace(t, "").replace(/^\s*:\s*/, "").trim();
    return [[t, d]];
  }).get();
  out[slug] = { images, intro, details };
  console.log("ok", slug, images.length, "img,", details.length, "points");
}
writeFileSync(new URL("../data/products.generated.json", import.meta.url), JSON.stringify(out, null, 2));
