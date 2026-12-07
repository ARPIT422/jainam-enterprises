import { SITE } from "@/data/site";
export const metadata = { title: "About Us – Jainam Enterprises", alternates: { canonical: "/about-us/" } };
export default function About() {
  return (
    <div className="wrap narrow">
      <h1>About Us</h1>
      <h2>Meet Your Dye &amp; Pigment Experts</h2>
      <p>Jainam Enterprises, a reputable establishment since 2019, stands as a beacon of trustworthiness in the market. Our journey, marked by the attainment of GST certification in 2022, showcases our unwavering commitment to compliance and integrity. With an impressive track record of delivering over 1,000 products nationwide, we have earned the confidence of our customers through consistent quality and reliability. Experience the convenience of seamless transactions with us - whether it&apos;s through our efficient WhatsApp ordering system or our user-friendly website, we ensure a hassle-free experience for our valued clientele. Trust Jainam Enterprises for unparalleled service, top-notch products, and a commitment to your satisfaction..</p>
      <ul className="ticks"><li>Premium Quality Products</li><li>Vibrant Color Solutions</li><li>Reliable Expertise and Support</li></ul>
    </div>
  );
}
