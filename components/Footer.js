import { SITE } from "@/data/site";

export default function Footer() {
  return (
    <footer className="site-foot">
      <div className="wrap foot-row">
        <img src={SITE.logoWhite} alt="Jainam Enterprises" />
        <p className="copy">Copyright © 2024 Jainam Enterprises, All Rights Reserved.</p>
        <address>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <span>{SITE.address}</span>
          <a href={`tel:${SITE.phone.replace(/\s/g, "")}`}>{SITE.phone}</a>
        </address>
      </div>
    </footer>
  );
}
