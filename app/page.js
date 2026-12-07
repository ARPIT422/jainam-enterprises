import Link from "next/link";
import { SITE, CATEGORIES, WHY, U } from "@/data/site";
import StatsBand from "@/components/StatsBand";
import BrandCarousel from "@/components/BrandCarousel";



export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-in">
          <h1>Deal&apos;s in Chemical Solvent Dyes, Pigment</h1>
          <p className="lead">Meet Your Dye &amp; Pigment Experts</p>
          <div className="row">
            <Link className="btn" href="/shop/">Our Product</Link>
            <a className="btn ghost" href={`https://wa.me/${SITE.whatsapp}?text=Hiii`} target="_blank" rel="noopener noreferrer">Order Send On Whatsapp</a>
          </div>
        </div>
      </section>

      <section className="wrap about">
        <img src="https://jainamenterprises.co.in/wp-content/uploads/elementor/thumbs/WhatsApp-Image-2024-04-23-at-1.48.53-PM-qn534o87q99al0ky80yss6mhx09ku545t2makha3e0.jpeg" alt="WhatsApp Image 2024-04-23 at 1.48.53 PM" loading="lazy" />
        <div>
          <h2>about us</h2>
          <h3>Meet Your Dye &amp; Pigment Experts</h3>
          <p>Jainam Enterprises, a reputable establishment since 2019, stands as a beacon of trustworthiness in the market. Our journey, marked by the attainment of GST certification in 2022, showcases our unwavering commitment to compliance and integrity. With an impressive track record of delivering over 1,000 products nationwide, we have earned the confidence of our customers through consistent quality and reliability. Experience the convenience of seamless transactions with us - whether it&apos;s through our efficient WhatsApp ordering system or our user-friendly website, we ensure a hassle-free experience for our valued clientele. Trust Jainam Enterprises for unparalleled service, top-notch products, and a commitment to your satisfaction..</p>
          <ul className="ticks">
            <li>Premium Quality Products</li><li>Vibrant Color Solutions</li><li>Reliable Expertise and Support</li>
          </ul>
        </div>
      </section>

      <section className="band">
        <div className="wrap feature">
          <img src={U + "2026/06/acid-slurry-img.png"} alt="slurry" loading="lazy" />
          <div>
            <h2>Acid-Free Surface Cleaner Concentrate – 100% Replacement of Acid Slurry</h2>
            <p>100% Replacement of Acid Slurry Experience powerful cleaning performance without the hazards of traditional acid-based cleaners. Our advanced acid-free cleaning solution is specially formulated to remove cement residue, limescale deposits, grout haze, dirt, and stubborn stains while being safer for surfaces and users. Designed for professional and industrial applications, this concentrated formula delivers exceptional cleaning power without causing damage to tiles, natural stone, concrete, metals, or other treated surfaces.</p>
            <ul className="ticks">
              <li>100% Acid-Free Formula</li><li>Powerful Cleaning Action</li><li>Non-Corrosive</li><li>Eco-Friendly</li><li>Low Odor &amp; User Friendly</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="wrap cats">
        <h2>Our Product</h2>
        <h3>We also deal in color, perfume</h3>
        <ul>
          {CATEGORIES.map(([n, d, c]) => (
            <li key={n} style={{ "--c": c }}><h4>{n}</h4><p>{d}</p></li>
          ))}
        </ul>
        <Link className="btn" href="/shop/">Our Product</Link>
      </section>

      <section className="band dark">
        <div className="wrap why">
          <div>
            <h2>Why choose us?</h2>
            <dl>
              {WHY.map(([t, d]) => (<div key={t}><dt>{t}</dt><dd>{d}</dd></div>))}
            </dl>
          </div>
          <img src={U + "2024/04/y-to-choose-us.png"} alt="Why choose us" loading="lazy" />
        </div>
      </section>

      <StatsBand />

      <section className="wrap quotes">
        <h2>Some feedbacks from honorable clients</h2>
        <h3>testimonials</h3>
        <p className="sat"><b>700 +</b> Satisfied Users Over the Global</p>
        <div>
          <blockquote><p>Switching to chemical solvent dyes pigments was a game-changer for our product line. The vibrant colors and consistent quality have elevated our final products.</p><cite>Om Utekar</cite></blockquote>
          <blockquote><p>The exceptional solubility and stability of these dyes in various solvents ensure ease of integration into our manufacturing processes, saving both time and resources.</p><cite>Shruti Naik</cite></blockquote>
        </div>
      </section>

      <BrandCarousel />
    </>
  );
}
