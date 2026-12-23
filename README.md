# REVIZ website (starter v1)

A responsive static website for REVIZ. It is ready to preview locally and deploy to Cloudflare Pages.

## Files
- `index.html` — complete website (HTML, CSS and JavaScript)
- `README.md` — setup and publishing notes

## Preview
Open `index.html` in a browser.

## Before accepting orders
The first product is intentionally marked **Coming soon**. No payment or PDF delivery is connected yet.

1. Open `index.html` in a text editor.
2. Find `const notes = [` near the bottom.
3. For each product, set:
   - `title`, `category`, `description`, `price`
   - `previewUrl`: public link to a sample PDF (optional)
   - `checkoutUrl`: the product's real checkout URL (required to enable Buy now)
4. Only upload sample pages publicly. Keep the full paid PDF private and configure delivery through your payment/digital-product provider.
5. Replace `hello@getreviz.in` with an email address you control, or remove the email link.

Example product entry:
```js
{
  id: "modern-indian-history",
  title: "Modern Indian History",
  category: "History",
  description: "Concise revision notes for competitive exam aspirants.",
  price: 25,
  status: "Available",
  cover: "sand",
  previewUrl: "https://YOUR-PUBLIC-SAMPLE-LINK",
  checkoutUrl: "https://YOUR-CHECKOUT-LINK"
}
```

## Free deployment with Cloudflare Pages
1. Create/sign in to a Cloudflare account.
2. Create a GitHub repository and upload `index.html` (and this README).
3. In Cloudflare Dashboard, open **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
4. Select the repository. For a plain static HTML site, leave the build command blank and set the output directory to `/` (or the repository root, depending on the UI prompt).
5. Deploy. Cloudflare will provide a `*.pages.dev` address.
6. Later, connect a custom domain if you decide to buy one.

## Notes
- This is a static front-end. It does not process payments, store customer data, or deliver paid files by itself.
- Test checkout links and PDF access from a separate browser/device before announcing a product.
- Add your final logo artwork and exact brand colours once you have them.
