# Spectraveller Studio

Palette-led storefront with secondary theme discovery for fixed curated photographic wall-art collections. Prototype only: generated sample artwork, illustrative rooms, and provisional dimensions/prices. No payments, orders or customer data.

## Preview and tests
Requires Node.js 20+. No runtime dependencies.

```sh
npm run dev
# http://localhost:4173/
npm test
```

Cloudflare Pages: build command `npm run build` and output directory `dist`. The static build emits fourteen public pages for the sample catalogue, including the home, populated palettes and themes, both discovery indexes, two collection details, basket and help. Removed print/gallery routes redirect to Explore the Spectrum. Prototype pages intentionally set noindex/nofollow; revise at launch. No account or provider setup is needed.

## Fixed collection model
The collection is the only sellable unit. Owner-defined print membership, print/outer-frame dimensions, frame finish, mount, x/y layout and complete-set price live in `data/catalogue.json`. The customer selects a collection and quantity. Artwork records remain separate and are not purchasable. Only palettes and themes with collections render in the storefront. Themes are declared in the catalogue and optional collection-level `themeIds` reference them. Both discovery paths link to the exact same canonical collection pages and prices; no duplicated products. The basket uses a new storage key and does not import obsolete individual print or custom gallery items.

`data/scenes.json` records empty-frame room PNGs with normalised apertures. The original PNG assets remain separate and unchanged; CSS composites them deterministically. Room previews are illustrative, while the proportional diagram derives its overall footprint from the fixed layout in centimetres. Demo sizes and prices need approval and print-quality testing before commercial use.

## Local scene studio
```sh
npm run dev:studio
# http://localhost:4173/scene-studio/
```
This creates a separate **dist-studio** build and starts a loopback-only server. Never deploy that directory. The public build excludes scene editor pages, scripts and scene metadata. Load a sample or upload a valid empty-frame PNG (up to 3 MB), map apertures visually or numerically, choose cover/contain, preview separate artwork and save/load a local draft. Persistent authenticated administration remains a launch dependency.

## Validation
`npm test` checks public routes, removed configurators, local-only studio separation, palette and theme membership, canonical collection identity, fixed layout, basket integrity and exact PNG source/build byte equality. Browser acceptance tests (desktop, phone and small phone) are included:
```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node tests/browser.cjs
```
Or set CHROMIUM_PATH to a compatible existing browser executable. Screenshots are saved in ignored test-results. Do not host the studio output, private originals or live checkout without explicit approval.
