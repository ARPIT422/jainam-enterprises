// Fills data/posts.generated.json with the article text from the live WordPress posts.
// Usage: npm install && npm run sync-posts
import * as cheerio from "cheerio";
import { writeFileSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const txt = ($, el) => $(el).text().replace(/\s+/g, " ").trim();
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/* Theme markup: <div class="cspt-entry-content"> <p> <h4 class="wp-block-heading"> <ol class="wp-block-list"><li><strong>Title</strong>: text</li> … */
export function parse(html) {
  const $ = cheerio.load(html);
  const box = $(".cspt-entry-content").first().length ? $(".cspt-entry-content").first() : $(".entry-content").first();
  const intro = [], sections = [];
  let cur = null;
  box.children().each((_, el) => {
    const t = el.tagName;
    if (/^h[1-6]$/.test(t)) { const h = txt($, el); if (h) { cur = { h, blocks: [] }; sections.push(cur); } }
    else if (t === "p") { const s = txt($, el); if (!s) return; cur ? cur.blocks.push({ p: s }) : intro.push(s); }
    else if (t === "ol" || t === "ul") {
      const items = $(el).children("li").map((_, li) => {
        const b = $(li).children("strong, b").first().text().replace(/\s*:\s*$/, "").trim();
        const full = txt($, li);
        const rest = b ? full.replace(new RegExp("^" + esc(b) + "\\s*:?\\s*"), "") : full;
        return [[b, rest]];
      }).get();
      const target = cur ? cur.blocks : null;
      if (items.every(([b]) => b)) {
        if (target) target.push({ [t]: items });
        else sections.push((cur = { h: "Overview", blocks: [{ [t]: items }] }));
      } else {
        // plain bullet list without bold titles -> keep as paragraphs
        items.forEach(([, d]) => (cur ? cur.blocks.push({ p: "• " + d }) : intro.push("• " + d)));
      }
    }
  });
  return { intro, sections };
}

async function main() {
  const src = readFileSync(new URL("../data/posts.js", import.meta.url), "utf8");
  const slugs = [...new Set([...src.matchAll(/"([a-z0-9-]{25,})"/g)].map((m) => m[1]))];
  const out = {};
  for (const slug of slugs) {
    const res = await fetch(`https://jainamenterprises.co.in/${slug}/`, { headers: { "User-Agent": "Mozilla/5.0 (compatible; JainamSync/1.0)" } });
    if (!res.ok) { console.warn("FAILED", slug, res.status); continue; }
    const post = parse(await res.text());
    if (!post.sections.length) { console.warn("EMPTY (selector did not match)", slug); continue; }
    out[slug] = post;
    console.log("ok", slug, "-", post.sections.length, "sections");
  }
  writeFileSync(new URL("../data/posts.generated.json", import.meta.url), JSON.stringify(out, null, 2));
  console.log(`\nSaved ${Object.keys(out).length}/${slugs.length} articles.`);
}
if (process.argv[1] === fileURLToPath(import.meta.url)) main();
