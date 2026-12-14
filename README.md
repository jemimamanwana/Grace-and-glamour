# Grace & Glamour

Website for Grace & Glamour: wigs, necklaces, men's jewellery, rings and bracelets.
It's a static site with a small backend on Vercel. Orders are saved in a Neon Postgres database.
No payment is taken online: customers pay by cash, M-Pesa or EcoCash when they collect or receive the order.

## Pages
- `index.html`: home
- `shop.html?c=<category>`: one shop page for every category:
  `wigs`, `necklaces`, `mens` (with `mens-bracelets`, `mens-necklaces`), `rings`, `bracelets`
- `product.html?id=<product id>`: product page with colour, quantity and **Add to Bag**
- `checkout.html`: details, then delivery, then payment. **Place Order** saves the order and opens WhatsApp with it
- `contact.html`: contact details and a form that opens WhatsApp
- `admin.html`: **your orders**, password protected. Change status, mark paid, add private notes, message the customer

## Editing
- **Products:** `products.js`. Photos are in `images/`.
- **Contact details, delivery options and fees, payment methods, currency, show/hide prices:** `shop-config.js`.
  The website and the server both read this file, so you only change things in one place.

## Backend (Vercel + Neon)
```
api/orders.js   POST   place an order (public)
                GET    list orders (admin)
                PATCH  update status / paid / note (admin)
api/health.js   GET    checks the database connection
api/_lib/       database connection, tables, order checks
```
Tables (`orders`, `order_items`) are created automatically the first time the site is used.

### One-time setup
1. **Import the GitHub repo into Vercel:** vercel.com, then Add New, then Project. No build settings are needed.
2. **Add the database:** in the Vercel project, go to **Storage**, then **Create Database**, then **Neon** (free plan), and connect it to the project.
   This sets `DATABASE_URL` automatically.
3. **Set your admin password:** go to **Settings**, then **Environment Variables**, then add `ADMIN_PASSWORD` with a long password only you know.
4. **Redeploy:** go to **Deployments**, then **⋯**, then **Redeploy**, so the new variables are picked up.
5. **Check it:** open `https://<your-site>/api/health`. It should say `"database":"connected"`.
   Then place a test order and open `https://<your-site>/admin.html`.

### Working locally (optional)
```
npm install
vercel link              # connect this folder to the Vercel project
vercel env pull .env.local
npm run db:check         # shows the connection and order counts
npm run dev              # runs the site and API locally
```

If the server is ever unreachable, checkout still lets the customer send the order on WhatsApp.
Those order numbers end in `-W…`, which means the order wasn't saved in the database.
