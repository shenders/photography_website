# Adding real collections and room backgrounds

The public catalogue is data-driven. A collection is one fixed design; palette and theme pages share its canonical URL. Never create separate products for each discovery path.

## 1. Prepare assets and confirm the design
- Obtain owner-approved, web-sized photo previews, preserving their supplied bytes and grading. Keep full-resolution/private originals outside the public Git repository.
- Add preview files to `public/images/art/` with stable unique filenames. Record orientation, pixel dimensions, descriptive alt text and original-photography provenance in the associated `prints` records in `data/catalogue.json`.
- Generate only the **empty** framed room in ChatGPT. Add the PNG unchanged to `public/images/scenes/`. The background is illustrative; do not generate or modify the artwork.
- Record frame dimensions, spacing, actual print/mount sizes (or null if not confirmed), palette names and hex values, theme IDs, design notes and price (null until approved). Derive overall width from the frame layout; use nominal dimensions until actual outer-frame measurements have been verified.

## 2. Map the room
- Add a scene record in `data/scenes.json`: name, stable ID, dimensions, image URL, tags, finish and ordered openings.
- From pixel coordinates (x, y, w, h), divide x/w by scene width and y/h by height. Use `fit: "contain"` by default. Only use `cover` if the owner has explicitly approved the crop. For a centred crop, compare source and aperture ratios and record the lost fraction per axis. Never stretch. The original photo remains uncropped in the individual viewer.
- Run `npm run dev:studio` and open /scene-studio/ locally. Load or upload the empty PNG, inspect/edit rectangles, select each photograph in its correct left-to-right position, choose fit and save a browser-local draft. Transfer approved geometry to scenes.json. The studio is not deployed publicly.

## 3. Add the product
- Add the collection record referencing the artwork IDs in arrangement order and the scene ID; each member uses x/y offsets from the arrangement's top-left in centimetres.
- Add/choose the palette category and any applicable themes. Store a collection-specific `colours` array and matching `colourNames` where available; palette discovery uses the category colours. No standalone prints or variants.
- Set `price: null` until the owner approves a price. Unpriced products have no basket action and cannot be inserted by stale or modified basket state.
- Original photographs must be marked `originalPhotography: true` on the collection and photo records. Product room previews are labelled digitally styled; individual photo links expose the exact approved preview files.

## 4. Validate and release
Run `npm test`; run `npm run build`; run `node tests/browser.cjs` with Playwright/Chromium at 1440, 390 and 320 CSS pixels. Inspect homepage hierarchy, aperture alignment and uncropped inspection, both discovery paths, overflow, dimensions and absence of unapproved checkout/pricing. Record results and unresolved items in PROJECT_STATUS.md. Commit to main after approval of any cropping; no checkout or commercial activation.

## Woodland Gold (22 December 2026)
- First original collection, Amber palette, Woodland/Nature/Autumn themes. Exact supplied WebP previews and named 1536 × 1024 PNG scene were copied without conversion; supplied WebP attachment filenames included a (1) suffix, removed from repository paths only.
- Latest owner-approved left image: 59387.webp (golden woodland arch); same 1024 × 1536 aspect ratio and existing alignment.
- Apertures: (424,249,120,174), (667,249,234,174), (1024,249,120,174).
- Source dimensions 1024 × 1536, 1536 × 1024, 1024 × 1536. Cover would remove 3.33% of portrait height and 10.34% of landscape width. Use contain pending crop approval, with small mount-coloured margins. Individual photo inspection is uncropped.
- Owner confirmed 126 cm nominal width (30 + 8 + 50 + 8 + 30), 40 cm nominal height; actual frame exterior and print/mount opening dimensions still need verification. No price set. The generated room illustrates arrangement, not measured production dimensions.
- Prior generated sample catalogue is archived in data/demo-catalogue.json and is not public or purchasable. Existing sample backgrounds remain available for internal studio reference.
