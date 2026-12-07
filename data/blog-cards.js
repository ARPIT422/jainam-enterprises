import { POSTS } from "./posts";

// Extra blog cards (no local article content yet) – they link to the live WordPress article.
const X = [
  ["What is Alphox 200?", "what-is-alphox-200"],
  ["Glycerin in Skincare Products: The Hydration Hero for Healthy, Glowing Skin", "glycerin-in-skincare-products-the-hydration-hero-for-healthy-glowing-skin"],
  ["Cocodiethanolamide: The Versatile Surfactant Enhancing Cleansing Formulations", "cocodiethanolamide-the-versatile-surfactant-enhancing-cleansing-formulations"],
  ["Citric Acid: The Zesty All-Rounder in Food, Cleaning, and Beyond", "citric-acid-the-zesty-all-rounder-in-food-cleaning-and-beyond"],
];

const EXTRA = X.map(([title, slug]) => ({
  title, slug, external: true,
  url: `https://jainamenterprises.co.in/${slug}/`,
  date: "04 Jun, 2024", iso: "2024-06-04", category: "Uncategorized", author: "admin",
}));

export const CARDS = [...POSTS, ...EXTRA];
export const PER_PAGE = 9;
export const TOTAL_PAGES = Math.ceil(CARDS.length / PER_PAGE);
export const pageHref = (n) => (n === 1 ? "/blog-grid-view/" : `/blog-grid-view/page/${n}/`);
