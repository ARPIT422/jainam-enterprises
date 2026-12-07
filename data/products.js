// 32 products from the live shop (names + slugs exact, same URLs as WordPress).
// Four products carry full descriptions/images pulled from the live site.
// Run `npm run sync-products` to fill in the rest (writes data/products.generated.json).
import generated from "./products.generated.json";
import { U } from "./site";

const base = [
  { slug: "acid-slurry", name: "Acid Slurry",
    images: [U + "2024/04/90-labsa-acid-slurry-500x500-1.webp", U + "2024/04/Acid-Slurry-VI-600x600-1.webp"],
    intro: "The primary use of an acid slurry  is to produce cleaning agents such as detergent powders and cleaning soaps. The acid slurry provides a sulfonic agent that affects the water. That is why acid slurry is being used in various cleaning products.",
    details: [
      ["Coloration", "The primary function of acid slurry pigment is to impart color to the substrate it is applied to. These pigments are typically vibrant and offer a wide range of colors, making them suitable for various applications."],
      ["Compatibility with Acidic Substrates", "Acid slurry pigments are designed to work well with acidic substrates. This characteristic makes them particularly useful for dyeing protein-based fibers such as wool, silk, and nylon, which are typically dyed in acidic conditions."],
      ["Excellent Lightfastness", "Acid slurry pigments often exhibit good lightfastness, meaning they can withstand prolonged exposure to light without significant fading. This property is crucial for applications where color retention over time is essential."],
      ["High Solubility", "Acid slurry pigments are soluble in water, which facilitates their application in dyeing processes. This solubility allows for uniform distribution of the pigment particles in the dye bath, resulting in even coloration of the substrate."],
      ["Penetration and Fixation", "Acid slurry pigments have the ability to penetrate the substrate and form strong bonds with the fibers. This ensures good color fastness and wash fastness, meaning the color remains stable even after repeated washing or exposure to other environmental factors."],
      ["Versatility", "Acid slurry pigments can be used in various application methods, including dyeing, printing, and painting. They can be applied to a wide range of substrates, including textiles, leather, paper, and even certain plastics."],
      ["Controlled pH", "Acid slurry pigments require an acidic environment for optimal performance. The pH of the dye bath is carefully controlled to ensure proper solubility and fixation of the pigment onto the substrate."],
    ] },
  { slug: "acid-thickner", name: "Acid Thickner",
    images: [U + "2024/04/product-jpeg-500x500-2.webp", U + "2024/04/acid-thickener-500x500-1.webp"],
    intro: "Acid Thickener (Fatty Amine Ethoxylate) is a type of cationic surfactant which is used for making disinfectant viscous in nature and inhibition of corrosion.",
    details: [
      ["Thickening", "Acid thickeners are primarily used to increase the viscosity of a formulation. This thickening effect helps in controlling the flow properties of the pigment dispersion, making it easier to handle and apply."],
      ["Improved Stability", "By thickening the formulation, acid thickeners can enhance the stability of the pigment dispersion. This stability is crucial to prevent settling or separation of pigment particles over time, ensuring uniformity in color and texture."],
      ["Suspension of Pigment Particles", "Acid thickeners aid in suspending pigment particles evenly throughout the formulation. This prevents pigment settling, ensuring that the color remains consistent and the pigment dispersion maintains its desired properties."],
      ["Ease of Application", "Thickened pigment dispersions are often easier to apply, whether by brush, roller, or spray. The increased viscosity helps in achieving better coverage and control during application, resulting in more uniform coatings or coloration."],
      ["Reduced Splattering", "Thicker pigment formulations are less prone to splattering during application, which can lead to a more controlled and cleaner application process, especially in spray applications."],
      ["Compatibility", "Acid thickeners are usually compatible with a wide range of pigment systems and other formulation components. This ensures that they can be easily incorporated into various formulations without causing adverse effects on color or performance."],
      ["Adjustable Rheology", "Depending on the specific acid thickener used and its concentration, the rheological properties of the pigment dispersion can be tailored to meet the desired application requirements, such as brushability, sag resistance, or leveling."],
    ] },
  { slug: "alpha-olefin-sulfonates-aos-liquid", name: "Alpha Olefin Sulfonates (AOS LIQUID)",
    images: [U + "2024/06/godrej-alfodet-l46-alpha-olefin-sulphonate-500x500-500x500-1.webp"],
    intro: "Alpha Olefin Sulfonates (AOS LIQUID), Packaging Type: Drum, Packaging Size: 220Kg", details: [] },
  { slug: "alphox-200", name: "Alphox 200",
    images: [U + "2024/04/product-jpeg-250x250-1.webp"],
    intro: "Alphox 200 is an ethylene oxide condensate of alkyl phenol. It is a pale-colored liquid soluble in water, vegetable oil, alcohol, glycogen ethers, and chloroform but insoluble in mineral oil and kerosene.",
    details: [
      ["Emulsification", "Alphox 200 can help stabilize emulsions, which are mixtures of two or more immiscible liquids. It can help disperse one liquid phase into another, creating a stable emulsion."],
      ["Wetting Agent", "As a surfactant, Alphox 200 can improve the wetting properties of liquids, allowing them to spread more easily over surfaces."],
      ["Foaming Agent", "In some formulations, Alphox 200 may be used to create or stabilize foams. Foaming agents are used in various industries, such as personal care products, detergents, and food processing."],
      ["Cleaning Agent", "In household and industrial cleaning products, Alphox 200 can help to solubilize and remove dirt, grease, and other contaminants from surfaces. Its surfactant properties make it effective at breaking down and dispersing soils."],
      ["Textile Industry", "Alphox 200 is often utilized in textile processing as an emulsifier, wetting agent, or detergent to aid in processes such as dyeing, printing, and finishing."],
      ["Agricultural Applications", "It may also find use in agricultural formulations as an adjuvant, helping to improve the spreading and effectiveness of pesticides or herbicides."],
      ["Industrial Applications", "Alphox 200 may be incorporated into various industrial processes where surfactant properties are required, such as in metalworking fluids, paints, coatings, and chemical manufacturing."],
    ] },
];

// Same order as the live shop (page 1, then page 2)
const rest = [
  ["aos-powder", "Aos Powder"], ["benzalkonium-chloride-bkc", "Benzalkonium Chloride (BKC)"],
  ["castor-oil", "Castor Oil"], ["caustic-soda", "Caustic soda"], ["cbsx-powder", "Cbsx Powder"],
  ["citric-acid", "Citric Acid"], ["cocoamido-propylbetaincapb", "Cocoamido Propylbetain(CAPB)"],
  ["cocodiethanolamide-cdea", "Cocodiethanolamide (CDEA)"], ["detergent-colour-speckles", "Detergent Colour Speckles"],
  ["edta-2na", "EDTA 2na"],
  ["en590-diesel-10-ppm-sulphur-ultra-low-sulphur-diesel", "10 PPM EN590 Diesel – 10 PPM Sulphur (Ultra Low Sulphur Diesel)"],
  ["en590-diesel-50-ppm-sulphu", "50 PPM EN590 Diesel – 50 PPM Sulphu"],
  ["ethylene-glycol-monostearate-egms", "Ethylene Glycol Monostearate (EGMS)"], ["fortified-salt", "Fortified Salt"],
  ["glycerin", "Glycerin"], ["labsa-96", "labsa slurry, labsa LABSA 96%"],
  ["light-liquid-paraffin-llp", "Light liquid paraffin (LLP)"], ["oxalic-acid", "Oxalic Acid"],
  ["pain-oil-32", "Pain Oil 32%"],
  ["rice-bran-oil-manufacturers-suppliers-premium-quality", "Rice Bran Oil Manufacturers & Suppliers | Premium Quality"],
  ["sles-28", "Sles 28%"], ["soda-ash", "Soda Ash"],
  ["sodium-lauryl-ether-sulphate-sles-70", "Sodium Lauryl Ether Sulphate (SLES 70%)"],
  ["sodium-lauryl-sulphate", "Sodium Lauryl Sulphate"], ["sodium-sulphate", "Sodium sulphate"],
  ["sodium-tripolyphosphate-stpp", "Sodium Tripolyphosphate (STPP)"],
  ["tri-chloroiso-cyanuric-acidtcca-90", "Tri-chloroiso-cyanuric-acid(Tcca 90)"],
  ["turkey-red-oiltro-70", "Turkey Red Oil(TRO 70%)"],
].map(([slug, name]) => ({ slug, name, images: [], intro: "", details: [] }));

export const PRODUCTS = [...base, ...rest].map((p) => ({ ...p, ...(generated[p.slug] || {}) }));
export const getProduct = (slug) => PRODUCTS.find((p) => p.slug === slug);
