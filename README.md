# NovaKey Digital (Demo) — demo storefront

Demo e-commerce storefront for software licences. All content is sample data.

## Stack
React 19 · Vite 6 · Tailwind CSS v4 · lucide-react · hash routing (GitHub Pages safe)

## Run locally
```
npm install
npm run dev
```

## Routes
| Route | Page |
|---|---|
| `#/` | storefront |
| `#/checkout/<product-id>` | checkout form |
| `#/checkout/business-quote` | business quote request |
| `#/order/<NK-XXXXXX>` | payment account + WhatsApp handoff |
| `#/admin` | admin dashboard (demo PIN `1234`) |

## Customer flow
1. Click a product → checkout
2. Fill in name / WhatsApp / quantity / payment method
3. Order reference `NK-XXXXXX` is generated; the payment account is shown with copy buttons
4. "Continue on WhatsApp" opens WhatsApp with the full order summary pre-written

## Admin dashboard
`#/admin`, PIN `1234` (changeable in Settings).
- **Products** — add, edit, delete. Each product has an icon tile (2-letter mark + two gradient colours), or a logo image URL that replaces the mark.
- **Orders** — every demo order placed in this browser.
- **Settings** — store name, tagline, WhatsApp number, email, Instagram, currency, admin PIN, and the payment accounts shown at checkout.

Data lives in `localStorage` (key `novakey.demo.v1`), so the dashboard works on a static host.
"Reset demo data" restores the seeded catalog.

## Swapping in real logos
`src/components/AppTile.jsx` already supports an image. Put files in `public/logos/`
and set the product's **Logo image URL** to `./logos/name.svg` in the admin dashboard.
Nothing else changes.

## Moving to a real backend
Replace the four functions at the bottom of `src/lib/store.js`
(`getState`, `saveProducts`, `saveSettings`, `addOrder`) with API calls.
No component touches `localStorage` directly.

## Deploy
Pushing to `main` runs `.github/workflows/deploy.yml` → GitHub Pages.
