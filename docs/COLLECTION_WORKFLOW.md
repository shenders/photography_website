# Adding real collections and room backgrounds

The public catalogue is data-driven. A collection is one fixed design; palette and theme pages share its canonical URL. Never create separate products for each discovery path.

## 1. Prepare assets and confirm the design
- Obtain owner-approved, web-sized photo previews, preserving their supplied bytes and grading. Keep full-resolution/private originals outside the public Git repository.
- Add preview files to `public/images/art/` with stable unique filenames. Record orientation, pixel dimensions, descriptive alt text and original-photography provenance in the associated `prints` records in `data/catalogue.json`.
- Generate only the **empty** framed room in ChatGPT. Add the PNG unchanged to `public/images/scenes/`. The background is illustrative; do not generate or modify the artwork.
- Record frame dimensions, spacing, actual print/mount sizes (or null if not confirmed), palette names and hex values, theme IDs, owner-approved copy following BRAND_VOICE.md (optional blurb array for paragraphs) and price (null until approved). Derive overall width from the frame layout; use nominal dimensions until actual outer-frame measurements have been verified.

## 2. Map the room
- Add a scene record in `data/scenes.json`: name, stable ID, dimensions, image URL, tags, finish and ordered openings.
- From pixel coordinates (x, y, w, h), divide x/w by scene width and y/h by height. Use `fit: "contain"` by default. Only use `cover` if the owner has explicitly approved the crop. For a centred crop, compare source and aperture ratios and record the lost fraction per axis. Never stretch. The individual viewer shows the complete owner-approved preview without further cropping.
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
- 23 December: owner supplied replacement crops, ordered left to right as IMG_1770.webp (golden arch), IMG_1776.webp (wide woodland path), IMG_1787.webp (sunburst beside evergreen). Exact supplied bytes; no additional crop, grading or regeneration.
- Apertures: (424,249,120,174), (667,249,234,174), (1024,249,120,174).
- Current preview dimensions 1535 × 2048, 2048 × 1535, 1535 × 2048 (approximately 3:4 / 4:3 / 3:4). Owner approved centred cropping on 23 December. Use cover in all three existing room apertures. Individual inspection shows the entire supplied crop. If a candidate print and mount opening are defined on a member, apply an additional uniform scale (minimum ratio of print to opening dimensions) to simulate the physical overlap without stretching.
- Supplier specifications checked 23 December: [nominal 30 × 40 portrait RÖDALM](https://www.ikea.com/gb/en/p/roedalm-frame-walnut-effect-60548921/) has 32 × 42 cm exterior, 20 × 29 cm mount opening, 21 × 30 cm recommended mounted print; [nominal 50 × 40 landscape RÖDALM](https://www.ikea.com/gb/en/p/roedalm-frame-walnut-effect-10548914/) has 52 × 42 cm exterior, 39 × 29 cm mount opening, 40 × 30 cm recommended mounted print. Owner-approved 8 cm gaps yield 126 × 40 cm nominal, 132 × 42 cm exterior footprint. Use exterior layout dimensions and preserve nominal frame sizes separately. Owner confirms stock mounts with proposed 9 × 12 inch portrait prints (22.86 × 30.48 cm) and 16 × 12 inch landscape print (40.64 × 30.48 cm); centre the prints behind the openings. Nominal hidden margins per edge: portrait 1.43 cm left/right and 0.74 cm top/bottom; centre 0.82 cm left/right and 0.74 cm top/bottom. The website simulates this masking, without modifying source assets. Candidate print formats are recorded separately from final dimensions, which remain null pending proof prints. No price set. Room mock-up remains illustrative, not a measured production diagram.
- Prior generated sample catalogue is archived in data/demo-catalogue.json and is not public or purchasable. Existing sample backgrounds remain available for internal studio reference.

## Optional room colour preview
- A scene can define a `colourPreview` array. Each entry has a unique region ID, plain label, same-size alpha mask URL, representative original surface colour (`reference`) and named hex presets. Use `public/masks/<scene-id>/` for mask files. Omit the array for rooms without masks and omit any unavailable surface (e.g. sofa).
- Trace the surface in source-image pixel coordinates. White/opaque is recoloured; transparent is untouched. Cut out frames, pillows, throws, lamps, foreground objects and other surfaces. Use antialiased edges. The Woodland Gold masks are SVG paths with transparent cutouts; a matching-size PNG alpha mask is also supported.
- The detail page only displays controls for defined regions, with custom colours and reset. A local canvas uses luminance of the original room pixels to retain texture and shading; the original background is still used for the default and reset. Artwork stays in the existing separate aperture layers. The preview is approximate, not a calibrated paint/fabric or relighting simulation. Never recolour source photographs.
- Test contrasting wall/sofa colours separately and together, inspect fine edges, and verify reset and no overflow on mobile. Do not use scene colour choices as product options or store them in the basket.

- Presets should span representative colour families rather than many near-identical shades. Woodland Gold uses 14 wall and 14 sofa options, with common neutrals and contrasting yellows, oranges, reds, pinks, purples, blues, greens and teal. The choices are illustrative hex values, not manufacturer paint or upholstery matches. Research references: [Benjamin Moore UK colour families](https://www.benjaminmoorepaint.co.uk/explore-colour-family/), [Dulux purple paint](https://www.dulux.co.uk/en/purple-paint), [Furniture Village sofa colour filters](https://www.furniturevillage.co.uk/sofas-and-armchairs/sofas/orange/). Keep the custom colour picker for individual shades.

- When surfaces meet, trace a single shared silhouette and use the same geometry in both masks. Review at full resolution with contrasting colours, especially the sofa back and seat around loose cushions and throw. Use versioned mask filenames on revisions to avoid stale cached masks.
