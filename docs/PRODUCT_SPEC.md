# Spectraveller Studio — Product specification
Date: 22 December 2026

## Brand and catalogue
The agreed brand and working rules are in AGENTS.md. The D1 logo is in assets/brand/; use its vector SVG in the web header. The original portfolio remains distinct from edited, colour-coordinated product derivatives. Provide collection-specific grades where warranted, keeping real photographic detail intact.
The selected homepage concept is B — The Colour Studio. Use the exact primary headline "A world of places. A spectrum of colours." with supporting copy about original photography thoughtfully edited and curated into complementary wall art collections. Keep the presentation product-led rather than travel-diary-led; display individual collection palettes, not a single universal palette. Retain the Scandinavian warmth, D1 logo and realistic interior previews. Colour-led discovery ("Explore the Spectrum") should be a first-class homepage route, as the sole shopping category, with fixed curated collections as the only products. Initial illustrative palettes include Amber, Sage, Azure, Terracotta, Slate and Linen; names and actual image assignments are not yet final. Palette tags should reflect the rendered product derivative, not just the original photograph. Store human-curated colours as metadata; automatic matching is optional.

## Interior visualisation — locked asset workflow
1. Generate themed, realistic room scene PNGs in ChatGPT with empty frames and any mounts physically present. Upload each scene as a reusable background asset. Use scenes for complete curated collections, with variations for different palettes, frame counts, sizes and finishes only as required by the designed products.
2. Store the owner-supplied final artwork PNG separately, unaltered, as the authoritative image; never incorporate it into an image-generation prompt or regenerate it inside a mock-up.
3. Each background has a viewport and aperture geometry for every frame (normalised rectangles initially; corner coordinates/masks if needed). Render the exact artwork PNG as a separate layer aligned to the aperture, sized proportionally with an explicit fit/crop policy, and clipped to the frame opening. Preserve visual fidelity when changing artwork, room theme or screen size.
4. Acceptance: exchanging a print replaces only the artwork layer, not the room or frames; generated scenery never alters the print. Verify at least a landscape and portrait arrangement on desktop and mobile for alignment, aspect ratio and visible borders. If resized public derivatives are needed for protection/performance, use approved non-generative processing only and retain untouched original bytes separately. Room scenes are illustrative, not exact views of a customer's home.


## Room scene administration — ongoing workflow
The scene library must be data-driven and editable after launch: new scenes are created in ChatGPT on demand, then uploaded without touching Git or redeploying the site. In the authenticated admin area, provide a scene uploader with PNG validation, name, palette/style tags, frame layout/count and optional frame-finish metadata. Show the uploaded background on an interactive editor where the owner draws/resizes each empty-frame aperture (normalised coordinates; undo/reset and precise adjustment), selects fit and orientation, and previews using existing catalogue PNGs. Save as draft, review alignment and publish to relevant collection routes; allow scene selection, reordering, archival and revision without breaking existing product references. Store scene images and metadata separately from the application bundle, with appropriate access controls. Initial prototype may use a small sample of scenes and a local draft editor; persistent authenticated publishing is required before commercial launch. No need to design all possible room styles before development.

## Locked storefront scope — collection-only (22 December 2026)
1. Mobile-first homepage communicates complete, professionally curated photographic wall-art collections, with a prominent palette discovery route and representative collection in a room.
2. Explore the Spectrum is the only shopping category. List populated palettes only; no theme, location, subject or other customer-facing filters. Palettes may contain multiple distinct collections.
3. Collection is the sole sellable unit. The owner fixes the photographs, print and outer-frame dimensions per member, frame finish, mounts, arrangement and spacing, and a single price. A set may combine differently sized prints in accordance with image quality and design intent. Customers choose collection and quantity only. No individual-print sales, gallery builder, size selector, finish selector, or customisation.
4. Collection detail includes the room preview, constituent photographs as informational artwork, fixed dimensions and specifications, dimensioned proportional arrangement and complete-set price. Demo dimensions and prices are explicitly provisional. Print quality at the selected physical dimensions must be validated before launch.
5. Demo basket stores fixed collection identity and quantity. No live payments or orders.
6. Scene Studio remains an internal/local tool: separate build output excluded from public storefront. Authenticated scene/catalogue administration remains a launch requirement. Preserve separate source artwork and empty-frame background compositing.
7. About/help and future customer policies. Do not invent guarantees or operational details before supplier selection.
8. Cloudflare-responsive website; no native app or PWA.

## Proposed technology
Cloudflare hosting; Cloudflare Pages is the initial proposed storefront hosting route, with Workers, R2 and D1 considered when dynamic features require them. Stripe and print-on-demand fulfilment provider candidates are proposals, not activated services. Start with a low-complexity demo catalogue and local preview. Confirm live architecture, pricing, privacy, payment and fulfilment separately before launch.

## Prototype acceptance
- Uses the D1 logo, selected Colour Studio concept B and the locked headline "A world of places. A spectrum of colours." with a clear brand hierarchy, distinct collection palettes and Scandinavian-inspired styling.
- Shows fixed collections and a direct colour-led discovery path using original approved public derivatives or unmistakably labelled placeholders. No standalone purchasable artwork or configuration controls.
- Palette-to-collection-to-basket flow works on phone and desktop, with readable navigation and keyboard-accessible controls. Fixed layout footprint and price agree with catalogue data.
- No broken links, misleading inventory/purchase claims or live checkout. Record validation and acceptable omissions.
- Actual commercial launch is a separate milestone: confirmed domain/trademark, catalogue rights/quality, pricing, print supplier, payment processing, privacy and customer policies, and order/fulfilment validation.
