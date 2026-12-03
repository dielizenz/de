# PayPal checkout page

A single checkout page with PayPal's buttons (yellow PayPal + card), hostable free on
Cloudflare Pages. It shows the product and the seller's name, and emails each order to you.

## 1. Fill in your details

Edit `public/config.js`:
- `paypalClientId` — from PayPal Developer Dashboard → Apps & Credentials (use the **Live** client ID to take real payments, or a **Sandbox** one to test).
- `sellerName` — your business name.
- `product.name` and `product.price` — what's being sold and its price.
- `currency`, and optionally `logoUrl`.

## 2. Deploy free on Cloudflare Pages

1. Put this folder in a Git repo (GitHub/GitLab), or use `npx wrangler pages deploy public`.
2. In Cloudflare → Pages → create a project from the repo.
   - Build command: none. Output directory: `public`.
3. You get a free `yourproject.pages.dev` address. You can add a custom domain later.

## 3. Order emails (optional)

The page posts each completed order to `/api/order`, handled by `functions/api/order.js`.
To get these by email, sign up at [resend.com](https://resend.com) (free tier) and set, in
Cloudflare Pages → Settings → Environment variables:
- `RESEND_API_KEY`
- `ORDER_TO` — your inbox
- `ORDER_FROM` — a sender verified in Resend (e.g. `orders@yourdomain.com`)

Without these, payments still work; orders are only logged, not emailed.

## Notes

- PayPal card details are entered in PayPal's own window/form, never stored by this page.
- Keep the product name and seller name accurate — that's what keeps the PayPal account in good standing.
- This page is standalone: it does not create orders in Shopify. If you want orders and
  (for licences) delivery handled automatically, connecting PayPal inside Shopify is simpler.
