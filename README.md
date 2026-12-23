# Spectraveller Studio

Palette-led storefront with secondary theme and editorial location discovery for fixed curated photographic wall-art collections. Preview storefront: Woodland Gold is the first original photographic collection, in a digitally styled room. No price is set. No payments, orders or customer data.

## Preview and tests
Requires Node.js 20+. No runtime dependencies.

```sh
npm run dev
# http://localhost:4173/
npm test
```

Cloudflare Pages: build command `npm run build` and output directory `dist`. The static build emits the home, populated palette and theme pages, discovery indexes, Explore the World and populated location pages, Woodland Gold, basket and help. Removed print/gallery routes redirect to Explore the Spectrum. Prototype pages intentionally set noindex/nofollow; revise at launch. No account or provider setup is needed.

## Fixed collection model
The collection is the only sellable unit. Owner-defined print membership, print/outer-frame dimensions, frame finish, mount, x/y layout and complete-set price live in `data/catalogue.json`. The customer selects a collection and quantity. Artwork records remain separate and are not purchasable. Only palettes and themes with collections render in the storefront. Themes are declared in the catalogue and optional collection-level `themeIds` reference them. All discovery paths link to the exact same canonical collection pages and prices; no duplicated products. The basket uses a new storage key and does not import obsolete individual print or custom gallery items.

`data/scenes.json` records empty-frame room PNGs with normalised apertures. The supplied artwork previews and PNG backgrounds remain separate and unchanged; CSS composites them deterministically. Room previews are illustrative, while the proportional diagram derives its overall footprint from the fixed layout in centimetres. Unpriced products cannot enter the basket. Nominal frame dimensions and actual print openings require physical verification and proof printing before commercial use. See [collection workflow](docs/COLLECTION_WORKFLOW.md).

## Explore the World
The local map uses Natural Earth land geography. Add owner-confirmed places and optional photograph/collection location tags in the catalogue; there is no separate product inventory. See [location workflow](docs/LOCATION_WORKFLOW.md).

## Founder team reference (preview only)
The website footer links to /team/ for the six AI advisers and their activation prompts. It is not a customer-facing staff directory. **Before commercial release, use `npm run build:without-team` as the Cloudflare build command** to omit both the page and every link to it. The AI profile files remain in the repository for internal project work.

## Local scene studio
```sh
npm run dev:studio
# http://localhost:4173/scene-studio/
```
This creates a separate **dist-studio** build and starts a loopback-only server. Never deploy that directory. The public build excludes scene editor pages, scripts and scene metadata. Load a sample or upload a valid empty-frame PNG (up to 3 MB), map apertures visually or numerically, choose cover/contain, preview separate artwork and save/load a local draft. Persistent authenticated administration remains a launch dependency.

## Validation
`npm test` checks public routes, removed configurators, local-only studio separation, palette, theme and location membership, canonical collection identity, fixed layout, basket integrity and exact image source/build byte equality. Browser acceptance tests (desktop, phone and small phone) are included:
```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node tests/browser.cjs
```
Or set CHROMIUM_PATH to a compatible existing browser executable. Screenshots are saved in ignored test-results. Do not host the studio output, private originals or live checkout without explicit approval.

