# REVIZ website
## Put it online (replaces the current site)
Fonts (Bricolage Grotesque, DM Sans, Patrick Hand) are bundled in public/fonts with their licences.
1. Install Node.js (LTS) from nodejs.org.
2. Unzip, open a terminal in the `reviz` folder.
3. Run `npx wrangler login`, then `npx wrangler deploy`.
The name in wrangler.jsonc (reviz-website) must match your Worker, and you must log in to the same Cloudflare account.
Keep a copy of your old site files first.
## Add images and products
Put images (3:4 shape, under 300 KB) in public/images. In public/products.js set e.g. cover:"images/cover.jpg", samples:["images/p1.jpg","images/p2.jpg"], pages:20. Then deploy again.
## Before launch
Add your email, policies, page count, and check the topic list against your PDF.
## Payments (not built)
Needs Worker code: create a Razorpay order, verify the payment signature on the server, then release the PDF from private R2 storage. Keep secret keys in Worker secrets. Never put paid PDFs in /public.

## Admin dashboard and subject GIFs
Open /admin/, choose Subjects, enter your password. Products, orders and customers still stay in your browser (download backups).
One-time setup, in the `reviz` folder:
1. `npx wrangler login`
2. `npx wrangler kv namespace create GIFS` and paste the id into wrangler.jsonc.
3. `npx wrangler deploy`
4. `npx wrangler secret put ADMIN_TOKEN` and type a long password (12+ characters, not used elsewhere).
Cloudflare Pages instead: deploy with `npx wrangler pages deploy public --project-name getreviz`, then in the dashboard add a KV binding named GIFS and a secret named ADMIN_TOKEN, and deploy again. Delete wrangler.jsonc first.
Free KV plan limits: 100,000 reads and 1,000 writes a day. A visit that loads GIF settings uses 7 reads plus 1 per GIF shown.
