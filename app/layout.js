import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { SITE } from "@/data/site";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--f-display", display: "swap" });
const body = Figtree({ subsets: ["latin"], variable: "--f-body", display: "swap" });

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.title,
  description: "Jainam Enterprises, Bhayandar west Thane – dealers in chemical solvent dyes, pigments, surfactants, cleaning chemicals and more. Order on WhatsApp.",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  icons: { icon: "https://jainamenterprises.co.in/wp-content/uploads/2024/04/cropped-JE-LOGO-01-270x270.png" },
  openGraph: { type: "website", siteName: SITE.name, title: SITE.title, url: SITE.url },
};

const orgLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  url: SITE.url,
  logo: SITE.logo,
  email: SITE.email,
  telephone: SITE.phone,
  address: { "@type": "PostalAddress", streetAddress: "Bhayandar west", addressRegion: "Thane", postalCode: "401101", addressCountry: "IN" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
          <a href="#content" className="skip">Skip to content</a>
          <Header />
          <main id="content">{children}</main>
          <Footer />
          <WhatsAppFloat />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
      </body>
    </html>
  );
}
