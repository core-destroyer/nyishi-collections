# Nyishi Collections

Shop for hand-cast Dokra brass jewellery and tribal art. The public site is [nyishicollections.com](https://nyishicollections.com). The source of the live deploy is [core-destroyer/nyishi-collections](https://github.com/core-destroyer/nyishi-collections) on `main`.

This file is the map for a later change. Read it before editing. Keep the cream-and-gold look, the routes, and the Razorpay seam. Do not rebuild the stack.

## Stack

Vite, React 18, React Router 7, and Tailwind 3. The shop is a static build. Express in `server.js` is only the payment API, and MilesWeb does not run it.

`vite.config.js` sets `base: '/'`. Leave it. Relative asset paths break when someone refreshes `/piece/...`.

`public/.htaccess` is copied into `dist/` and tells Apache to serve `index.html` for unknown paths. MilesWeb needs that file. Do not delete it when adding a page.

## Look

Vintage paper and antique gold. The page is cream, the type is warm brown, and the metal is brass. Do not turn the background black.

| Token | Hex | Use |
| --- | --- | --- |
| `paper` | `#FBF6EE` | Page |
| `paper-100` | `#F3E6D3` | Panels, footer, bag |
| `paper-200` | `#E7D3B4` | Deeper paper blocks |
| `ink-950` | `#2A2118` | Headings and body |
| `ink-700` | `#6E5C48` | Secondary text |
| `gold-200` | `#7A5624` | Labels on cream |
| `gold-400` | `#C4A35A` | Lines and the gold button |

Headings are Cormorant Garamond. Body is Inter. Both load from `index.html`.

Reuse the classes in `src/index.css`: `eyebrow`, `rule`, `gold-link`, `case`, `plate`, `field`, `btn-gold`, `btn-line`, `reveal`, `arrive`, `kenburns`, `card-lift`, `photo-in`, `hero-panel`, `marquee`, `route-veil`. The offer line scrolls. The hero photograph slowly zooms. Changing page draws a cream veil with a gold edge. Pieces unmask one after another and lift on hover. `Reveal` fades a block in on scroll. All of these stop when the visitor prefers reduced motion. Do not disable page zoom.

The logo is a transparent PNG (`src/assets/logo.png`, also `public/logo.png`). The white field has been removed. Do not put it back on a white rectangle, and do not swap in the old JPEG.

Product photos are Unsplash stand-ins. Replace `image` and `secondaryImage` on the product when real photographs exist. Keep them as HTTPS URLs. Do not commit large video or image files into the repo. The FTP deploy uploads the whole `dist/` folder.

## Routes

Defined in `src/App.jsx`. `Layout` wraps every page with the header, footer, mobile bar, and bag drawer.

| Path | File | What it is |
| --- | --- | --- |
| `/` | `src/pages/HomePage.jsx` | Hero, rooms, four pieces, craft teaser |
| `/collection` | `src/pages/CollectionPage.jsx` | Grid. Query keys: `category`, `q`, `sort` |
| `/piece/:slug` | `src/pages/PiecePage.jsx` | One work |
| `/story` | `src/pages/StoryPage.jsx` | Dokra essay. Copy lives in `src/components/DokraStory.jsx` |
| `/wishlist` | `src/pages/WishlistPage.jsx` | Saved pieces |
| `/checkout` | `src/pages/CheckoutPage.jsx` | Address and Razorpay |
| `/policies` | `src/pages/PoliciesPage.jsx` | Shipping, returns, care, privacy, terms. Hash links: `#shipping`, `#returns`, `#care`, `#privacy`, `#terms` |

`sort` accepts `popular` (catalog order), `rating`, `price-low`, `price-high`.

## Where to make a small change

**Add or edit a piece.** Edit the `PRODUCTS` array in `src/data/products.js`. Each object needs a unique numeric `id`, a unique `slug`, a `category` id from `CATEGORIES`, `price`, `originalPrice`, `rating`, `reviews`, `tag`, `image`, `secondaryImage`, `description`, `material`, `craft`, `origin`, `weight`, and `inStock`. The piece URL is `/piece/<slug>`. Do not rename a slug that may already have been shared. Home shows the first four products, and the hero features `PRODUCTS[0]`.

**Add a category.** Add it to `CATEGORIES` in the same file. Use a new `id` and point products at it. The menu links are the `LINKS` array in `src/components/Header.jsx`. The bar itself stays a menu button, the mark, search, wishlist, and bag. Do not put those links back in a row beside the logo, and do not put the search field in that row. Footer and the home “rooms” row read `CATEGORIES` themselves.

**Contact, phone, email, WhatsApp.** Edit `src/data/site.js` only. The header, footer, mobile chat button, and the enquire link on a piece all call `whatsappLink()`.

**Bag, coupon, shipping.** Logic is `src/context/CartContext.jsx`. The drawer is `src/components/CartDrawer.jsx`.

- Coupon `NYISHI10` takes 10% off.
- Shipping is free at ₹1,999 and above. Otherwise it is ₹99. An empty bag ships at ₹0.
- The bag is saved in `localStorage` under `nyishi_cart`. The wishlist is `nyishi_wishlist`.
- `addToCart(product, quantity)` opens the drawer. Pass `{ open: false }` when sending the visitor straight to checkout.

**Policies and the craft story.** `src/pages/PoliciesPage.jsx` and `CRAFT_STEPS` in `src/components/DokraStory.jsx`. The care sentence shared with the piece page is `CARE_TIP` in `src/data/site.js`.

**Page title.** Call `usePageMeta(title, description)` from `src/lib/usePageMeta.js` at the top of the page component.

## Razorpay

Checkout always offers Razorpay. The behaviour is decided in `src/lib/razorpay.js`.

- No `VITE_RAZORPAY_KEY_ID`: the button places a **demonstration** order. The success screen says nothing was charged. No request is sent to Razorpay.
- Key set, no `VITE_API_BASE`: Checkout.js opens with that public key. The order is not created on the server.
- Key and `VITE_API_BASE` both set: the page `POST`s `/api/razorpay/create-order`, opens Checkout with the returned order id, then `POST`s `/api/razorpay/verify-payment`.

Those two routes are in `server.js`. The Razorpay secret is `RAZORPAY_KEY_SECRET`. Never put the secret in a `VITE_` variable. Vite inlines `VITE_` values into the browser bundle.

`server.js` also has PayU hash routes. The shop UI does not call them. Leave them until someone asks for PayU.

Copy `.env.example` to `.env` for local keys. `.env` is gitignored.

```bash
cp .env.example .env
npm run dev          # shop on http://localhost:3000
npm run server       # API on http://localhost:5000
```

The dev server proxies `/api` to port 5000.

A key in a local `.env` is not enough for the live site. GitHub Actions runs `npm run build` with no `.env`. To put a live key on MilesWeb, add `VITE_RAZORPAY_KEY_ID` and `VITE_API_BASE` to the build step in `.github/workflows/deploy.yml` from GitHub Actions secrets, then push `main`. The Express server still has to be hosted somewhere MilesWeb can reach, and `VITE_API_BASE` must be that origin with no trailing slash. Until both exist, leave the variables empty so checkout stays an honest demonstration.

## Commands

```bash
npm install
npm run dev       # http://localhost:3000
npm run server    # http://localhost:5000
npm run build     # writes dist/
npm run preview   # serves dist/
```

There is no test runner. After a shop change, run `npm run build`, open the preview, and walk home → a piece → bag → checkout. A demonstration checkout must show “Order noted” and the sentence that nothing was charged.

Node 20 is what the deploy workflow uses.

## Deploy

Pushing `main` on `core-destroyer/nyishi-collections` runs `.github/workflows/deploy.yml`. The workflow also runs every five minutes from `main`. It installs with `npm ci`, builds, and uploads **the contents of `dist/`** to MilesWeb over FTP.

GitHub Actions secrets:

| Secret | Purpose |
| --- | --- |
| `FTP_SERVER` | MilesWeb FTP host. If this is empty, the workflow builds and skips the upload. |
| `FTP_USERNAME` | FTP user |
| `FTP_PASSWORD` | FTP password |
| `FTP_SERVER_DIR` | Optional. Defaults to `public_html/` |

Only `dist/` is uploaded. `server.js`, this README, and the repo-root `index.php` do not go to the site. `index.php` only redirects a local folder to `dist/` and can be ignored for the live host.

Write access to `core-destroyer/nyishi-collections` is required. A fork does not deploy the live site. If a push to `origin` returns 403, the account is not a collaborator. Put the commit on a fork and have the owner pull it into `main`:

```bash
git pull https://github.com/vipulmyzenmoney-maker/nyishi-collections.git main
git push origin main
```

That owner push is what MilesWeb receives.

## Guardrails for a small edit

- Match the files above. Do not add another framework, a CSS library, or a new payment provider in the UI.
- Keep prices in rupees, shipping at ₹1,999 / ₹99, and coupon `NYISHI10` unless the owner asks.
- A new page needs a route in `src/App.jsx` and a real link. Do not leave `href="#"`.
- Do not claim a payment succeeded when `VITE_RAZORPAY_KEY_ID` is empty.
- Do not print secrets, FTP passwords, or `RAZORPAY_KEY_SECRET` into the client, the README, or a commit.
- After the edit, `npm run build` must pass before the push to `main`.
