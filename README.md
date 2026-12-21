# Spectraveller Studio

First non-transactional storefront prototype. All displayed catalogue photography is generated demo artwork, not the owner's photography. No payments, customer data, ordering or public launch.

## Local preview
Requires Node.js 20+ (developed with Node 24). No runtime dependencies.

```sh
npm run dev
# Open http://localhost:4173/
npm test
```

The static build emits 16 HTML pages with independent, shareable route URLs and descriptive page metadata to `dist/`. Cloudflare Pages can build with `npm run build` and output directory `dist` once the owner authorises deployment. The prototype intentionally sets noindex/nofollow; this must be revised at launch. No account or provider setup is needed.

## Structure
- `data/catalogue.json`: illustrative prints, palette tags, collection membership and demo configuration prices.
- `data/scenes.json`: stable scene IDs, tags, PNG dimensions, finish and rectangular normalised apertures with explicit centred cover/contain.
- `public/images/art/`: illustrative demo PNG sources (separate from interiors).
- `public/images/scenes/`: four generated, empty-frame PNGs.
- `scripts/build.mjs`: static site generation; `src/app.mjs`: interactive filters, configuration, gallery, basket and scene studio.
- `src/model.mjs`: pure business and geometry functions.
- `tests/`: build, catalogue and model checks; optional browser acceptance test.

The site uses HTML/CSS/ES modules instead of a framework because its current functionality is static public content and modest client state. This preserves direct navigation, avoids dependencies and suits Cloudflare hosting. JSON and image locations can later be supplied by authenticated APIs and object storage; do not store private originals or secrets in Git. The existing scene and catalogue object IDs can be preserved.

## Room scenes
Visit /scene-studio/. Select a sample or upload a valid empty-frame PNG (up to 3 MB in this browser-local demo). Draw apertures on the image, or add rectangles using keyboard-accessible precise numeric controls. Choose cover (centred crop) or contain (whole image with white space), select preview artwork, name/tag and save/load a local draft. Browser storage quota applies; this is not a publishing/admin system. Source artwork is never passed to generation, canvas or an image transformation. A room image is independent and its actual frame colour and geometry are fixed. Configured finishes/sizes are represented in the separate proportional schematic; realistic room previews are illustrative, not scale-accurate to each selected size and finish.

## Validation
`npm test` checks internal links and files, source/build byte equality, data, filtering, configuration, basket totals, templates and frame compatibility. For actual viewport and interaction checks, install Playwright locally (not a production dependency):
```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node tests/browser.cjs
```
Or set CHROMIUM_PATH to a compatible existing browser executable. Browser test screenshots are saved in the ignored test-results folder. Do not enable public indexing or checkout before commercial launch requirements are cleared.
