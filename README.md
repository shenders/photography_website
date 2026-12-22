# Spectraveller Studio

Palette-led storefront for fixed curated photographic wall-art collections. Prototype only: generated sample artwork, illustrative rooms, and provisional dimensions/prices. No payments, orders or customer data.

## Preview and tests
Requires Node.js 20+. No runtime dependencies.

```sh
npm run dev
# http://localhost:4173/
npm test
```

Cloudflare Pages: build command `npm run build` and output directory `dist`. The static build emits eight public pages, including the home, populated palettes, two collection details, basket and help. Removed print/gallery routes redirect to Explore the Spectrum. Prototype pages intentionally set noindex/nofollow; revise at launch. No account or provider setup is needed.

## Fixed collection model
The collection is the only sellable unit. Owner-defined print membership, print/outer-frame dimensions, frame finish, mount, x/y layout and complete-set price live in `data/catalogue.json`. The customer selects a collection and quantity. Artwork records remain separate and are not purchasable. Only palettes with collections render in the storefront. The basket uses a new storage key and does not import obsolete individual print or custom gallery items.

`data/scenes.json` records empty-frame room PNGs with normalised apertures. The original PNG assets remain separate and unchanged; CSS composites them deterministically. Room previews are illustrative, while the proportional diagram derives its overall footprint from the fixed layout in centimetres. Demo sizes and prices need approval and print-quality testing before commercial use.

## Local scene studio
```sh
npm run dev:studio
# http://localhost:4173/scene-studio/
```
This creates a separate **dist-studio** build and starts a loopback-only server. Never deploy that directory. The public build excludes scene editor pages, scripts and scene metadata. Load a sample or upload a valid empty-frame PNG (up to 3 MB), map apertures visually or numerically, choose cover/contain, preview separate artwork and save/load a local draft. Persistent authenticated administration remains a launch dependency.

## Validation
`npm test` checks public routes, removed configurators, local-only studio separation, palette membership, fixed layout, basket integrity and exact PNG source/build byte equality. Browser acceptance tests (desktop, phone and small phone) are included:
```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node tests/browser.cjs
```
Or set CHROMIUM_PATH to a compatible existing browser executable. Screenshots are saved in ignored test-results. Do not host the studio output, private originals or live checkout without explicit approval.
