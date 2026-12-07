# Jainam Enterprises – Next.js redesign (static)

    npm install
    npm run dev          # http://localhost:3000
    npm run sync-products  # pulls remaining product text/images from the live site
    npm run build        # static site in /out

- URLs match WordPress (`/shop/`, `/product/<slug>/`, `/about-us/` …) so existing rankings carry over.
- Cart is client-side (localStorage) and sends an enquiry via WhatsApp. No backend.
- Product images still hot-link to the old WordPress uploads; download them to `public/` before the WordPress site goes away.
