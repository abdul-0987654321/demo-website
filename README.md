# NovaKey Digital (Demo) — software licence storefront

Multi-page demo storefront. React 19 · Vite 6 · Tailwind v4 · lucide-react · hash routing.

## Pages
`#/` home · `#/products` · `#/products/<category>` · `#/product/<id>` · `#/how-it-works` · `#/about` · `#/faq` · `#/guides/activation` · `#/guides/download` · `#/contact` · `#/checkout/<id>` · `#/checkout/business-quote` · `#/order/<ref>` · `#/admin`

## Admin
`#/admin` — password is in Settings (`admin_password`). Products, orders and all store settings are editable, with image upload for product artwork and the store logo.

## Backend
Fill in `src/lib/supabase-config.js` with the project URL and anon key.
While it is empty the site runs on browser storage so the demo still works.
All data access lives in `src/lib/db.js` — nothing else touches the backend.

Required tables: `products`, `settings`, `orders`. Storage bucket: `product-images` (public).

## Local
`npm install` then `npm run dev`. Pushing to `main` deploys to GitHub Pages.
