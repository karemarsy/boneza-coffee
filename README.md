# Boneza Coffee — website

The new Boneza Coffee site: single-origin Red Bourbon from Boneza, on Lake Kivu.
Built with Next.js (App Router) and three.js.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
```

## Pages

| URL          | File                     | What it is |
|--------------|--------------------------|------------|
| `/`          | `components/TheBag.jsx`  | Home: pour splash, 3D bag on scroll, sizes, photo ring |
| `/shop`      | `components/Shop.jsx`    | Product page: size, how often, quantity, add to bag |
| `/story`     | `components/Story.jsx`   | Our story: pinned scroll film of six photos |
| `/wholesale` | `components/Wholesale.jsx` | Offers deck and quotation form |
| `/contact`   | `components/Contact.jsx` | Contact details and message form |
| `/bag`       | `components/Cart.jsx`    | Bag → delivery → payment → done |

Shared: `components/SiteHeader.jsx`, `components/SiteFooter.jsx`.
Images: `public/images/` (real Boneza photos, bag cut-out and logos).

## How the pages are built

The pages were converted from the approved design. Each one is a class with two parts:

- `renderVals()` works out the values the page shows (prices, labels, links, handlers);
- `template(v)` is the markup, reading those values as `v.something`.

`lib/dc.js` holds the small base class (`DCLogic`) and `usePhone()`, which is true on screens
700 px wide or less. Phone layout itself comes from the `@media (max-width:700px)` rules in
each page's CSS.

The bag is saved in the browser (`localStorage`, key `boneza-bag`) and also passed in the
link (`/bag?bag=<size>-<qty>-<once|sub>`), so the size picked on Shop carries over.

## Not done yet

- **Real payments and orders.** Checkout is a prototype: no payment is taken and no order is
  sent anywhere. MTN MoMo, Airtel Money and card payments need a payment provider and a server
  to record orders.
- **Forms.** The wholesale and contact forms show a thank-you message but don't send anything yet.
- **Server rendering / SEO.** Pages render in the browser only (`components/ClientOnly.jsx`),
  because they read the screen size and saved bag as they start. Search engines see the page
  titles and descriptions, but not the page text yet.
- **Image optimisation.** Images are plain `<img>` tags (the lint warnings suggest `next/image`).
- **Facts to confirm with Boneza** (shown on the site as `[... TO CONFIRM ...]`):
  tasting notes, grind options, subscription price, Kigali delivery fee, rest-of-Rwanda
  delivery days and cost, shop opening hours, wholesale price list, order number format.
