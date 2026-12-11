# Divine Agro Foods website

React 19 + Vite + Tailwind CSS 4, with three.js (React Three Fiber) for the 3D tins, Lenis for smooth scrolling and Motion for animation. No server is needed: it builds to static files.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in dist/
npm run preview    # serve dist/ locally
```

## Deploy

Upload `dist/` to any static host. Page links such as `/products` need the host to send unknown paths to `index.html`:

- **Vercel**: `vercel.json` is included.
- **Netlify / Cloudflare Pages**: `public/_redirects` is included.
- **GitHub Pages**: the build copies `index.html` to `404.html`.

## Where things live

| Path | What it is |
|---|---|
| `src/data/products.ts` | The 43 products from the February 2026 catalogue: brand, range, pack sizes, cartons, drained weights, copy |
| `src/data/catalog.ts` | Recipes, dishes and films |
| `src/data/ranges.ts` | The six ranges; the five canned ones drive the scrolling 3D tin |
| `public/catalogue/packs/` | Pack shots cut out of the catalogue |
| `public/downloads/` | The redesigned PDF catalogue offered for download |
| `tools/catalogue/` | Scripts that extract the catalogue, cut the pack shots, write `products.ts` and lay out the PDF |
| `src/lib/site.ts` | Phone, WhatsApp, email, address, dispatch regions |
| `src/styles.css` | Brand colours, type scale, glass, buttons, cursor |
| `src/three/` | The 3D tin model and the two scenes (hero and range) |
| `src/components/` | Navigation, footer, cursor, drag rail, product and recipe sheets, enquiry form |
| `src/pages/` | Home, Products, Brands, Recipes, Trade, About |
| `public/img/` | Photos as webp at 600 and 1200 px wide |
| `public/tins/label/` | Label textures wrapped round the 3D tins |
| `public/tins/pack/` | Cut-out tin photos |
| `tools/build_assets.py` | Rebuilds the webp photos, tin textures and logo files from originals |

### Adding a photo
Put the `.jpg` in your originals folder and run
`python3 tools/build_assets.py <photos_dir> <tin_photos_dir> public`, then refer to it in the catalog by its file name without the extension.

### Adding a 3D tin
Add a front-facing tin photo on a plain background to the `TINS` list in `tools/build_assets.py`, rebuild, then use its key in `src/data/ranges.ts`.

## Brand

| Token | Hex | Use |
|---|---|---|
| Green | `#0F592F` | From the logo field. Buttons, active states |
| Forest | `#062A17` | Dark sections, footer |
| Leaf | `#A6DD3E` | From the logo leaves. Small accents on dark |
| Saffron | `#F5A11C` | From the logo swoosh. Main calls to action |
| Mist | `#F2F5EF` | Light background |
| Ink | `#0E2116` | Text |

Type: Bricolage Grotesque for headings, Instrument Sans for text (both self-hosted, open licence).

## Behaviour notes
- Drag or swipe sideways on any tin to spin it; vertical swipes still scroll the page. Arrow keys turn it when focused.
- The custom cursor appears only with a mouse or trackpad.
- With "reduce motion" switched on, smooth scrolling, floating and auto-spin are off.
- Without WebGL, still tin photos are shown instead of the 3D scenes.
- Enquiry forms open WhatsApp or email with the message filled in; nothing is stored.

## Updating the catalogue
1. Edit `tools/catalogue/catalogue.py` (products and pack sizes), then run `python3 catalogue.py`.
2. `python3 gen_products.py` rewrites `src/data/products.ts`.
3. `python3 build_pdf.py && node print.mjs $PWD/catalogue.html $PWD/out.pdf` rebuilds the PDF; copy it to `public/downloads/`.
The scripts expect the original catalogue PDF and page renders next to them (see `crop.py`); paths at the top of each script may need changing on your machine.
