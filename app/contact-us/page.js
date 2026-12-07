import QuoteForm from "@/components/QuoteForm";
import { SITE } from "@/data/site";

export const metadata = { title: "Contact Us – Jainam Enterprises", alternates: { canonical: "/contact-us/" } };

export default function Contact() {
  return (
    <div className="wrap contact">
      <div>
        <h1>Contact Us</h1>
        <p>Have any question <a href={`tel:${SITE.phone.replace(/\s/g, "")}`}>{SITE.phone}</a></p>
        <p><a href={`mailto:${SITE.email}`}>{SITE.email}</a><br />{SITE.address}</p>
        <a className="btn wa" href={`https://wa.me/${SITE.whatsapp}?text=Hiii`} target="_blank" rel="noopener noreferrer">Order Send On Whatsapp</a>
      </div>
      <section className="enquiry" aria-labelledby="enq">
        <h2 id="enq">Send an Enquiry</h2>
        <p className="muted">Tell us what you need and we&apos;ll get back with the best quote.</p>
        <QuoteForm />
      </section>
    </div>
  );
}
