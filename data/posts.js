import local from "./post-content";
import generated from "./posts.generated.json";

// Titles/dates as on WordPress. Article URLs are the same as WordPress (/<slug>/).
const L = [
  ["Discovering the Power of Sodium Tripolyphosphate (STPP) in Industry", "discovering-the-power-of-sodium-tripolyphosphate-stpp-in-industry", "sodium-tripolyphosphate-stpp"],
  ["Sodium Sulphate: Exploring Its Uses, Production, and Environmental Impact", "sodium-sulphate-exploring-its-uses-production-and-environmental-impact", "sodium-sulphate"],
  ["Unveiling the Power of Unveiling the Power of Trichloroisocyanuric Acid (TCCA 90)", "unveiling-the-power-of-unveiling-the-power-of-trichloroisocyanuric-acid-tcca-90", "tri-chloroiso-cyanuric-acidtcca-90"],
  ["Exploring Pain Oil 32%: A Soothing Solution for Aches and Discomfort", "exploring-pain-oil-32-a-soothing-solution-for-aches-and-discomfort", "pain-oil-32"],
  ["Unveiling SLES 28%: The Versatile Surfactant Powering Your Everyday Products", "unveiling-sles-28-the-versatile-surfactant-powering-your-everyday-products", "sles-28"],
  ["Oxalic Acid: Exploring Uses, Benefits, and Safety Considerations", "oxalic-acid-exploring-uses-benefits-and-safety-considerations", "oxalic-acid"],
  ["SLES 70%: The Powerhouse Surfactant in Your Everyday Products", "sles-70-the-powerhouse-surfactant-in-your-everyday-products", "sodium-lauryl-ether-sulphate-sles-70"],
  ["Soda Ash: The Versatile Alkaline Wonder of Industry", "soda-ash-the-versatile-alkaline-wonder-of-industry", "soda-ash"],
  ["Light Liquid Paraffin: A Soothing Emollient for Skin and Beyond", "light-liquid-paraffin-a-soothing-emollient-for-skin-and-beyond", "light-liquid-paraffin-llp"],
];
const id = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const POSTS = L.map(([title, slug, product]) => {
  const g = generated[slug];
  const c = g && g.sections && g.sections.length ? g : local[slug] || { intro: [], sections: [] };
  const sections = c.sections.map((s) => ({ ...s, id: id(s.h) }));
  const words = [...c.intro, ...sections.flatMap((s) => s.blocks.flatMap((b) => b.p ? [b.p] : (b.ol || b.ul).flat()))].join(" ").split(/\s+/).length;
  return {
    title, slug, product, url: `/${slug}/`, liveUrl: `https://jainamenterprises.co.in/${slug}/`,
    date: "04 Jun, 2024", longDate: "June 4, 2024", iso: "2024-06-04", category: "Uncategorized", author: "admin",
    intro: c.intro, sections, minutes: Math.max(1, Math.round(words / 200)),
  };
});
export const getPost = (slug) => POSTS.find((p) => p.slug === slug);
