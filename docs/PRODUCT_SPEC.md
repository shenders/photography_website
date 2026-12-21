# Spectraveller Studio — Product specification
Date: 21 December 2026

## Brand and catalogue
The agreed brand and working rules are in AGENTS.md. The D1 logo is in assets/brand/; use its vector SVG in the web header. The original portfolio remains distinct from edited, colour-coordinated product derivatives. Provide collection-specific grades where warranted, keeping real photographic detail intact.
The selected homepage concept is B — The Colour Studio. Use the exact primary headline "A world of places. A spectrum of colours." with supporting copy about original photography thoughtfully edited and curated into complementary wall art collections. Keep the presentation product-led rather than travel-diary-led; display individual collection palettes, not a single universal palette. Retain the Scandinavian warmth, D1 logo and realistic interior previews. Colour-led discovery ("Explore the Spectrum") should be a first-class homepage route, alongside subject/destination discovery and curated collections. Initial illustrative palettes include Amber, Sage, Azure, Terracotta, Slate and Linen; names and actual image assignments are not yet final. Palette tags should reflect the rendered product derivative, not just the original photograph. Store human-curated colours as metadata; automatic matching is optional.

## Interior visualisation — locked asset workflow
1. Generate themed, realistic room scene PNGs in ChatGPT with empty frames and any mounts physically present. Upload each scene as a reusable background asset. Use scenes for individual products, curated collections and gallery layouts, with variations for different palettes, frame counts, sizes and finishes as needed.
2. Store the owner-supplied final artwork PNG separately, unaltered, as the authoritative image; never incorporate it into an image-generation prompt or regenerate it inside a mock-up.
3. Each background has a viewport and aperture geometry for every frame (normalised rectangles initially; corner coordinates/masks if needed). Render the exact artwork PNG as a separate layer aligned to the aperture, sized proportionally with an explicit fit/crop policy, and clipped to the frame opening. Preserve visual fidelity when changing artwork, room theme or screen size.
4. Acceptance: exchanging a print replaces only the artwork layer, not the room or frames; generated scenery never alters the print. Verify at least a landscape and portrait arrangement on desktop and mobile for alignment, aspect ratio and visible borders. If resized public derivatives are needed for protection/performance, use approved non-generative processing only and retain untouched original bytes separately. Room scenes are illustrative, not exact views of a customer's home.


## Room scene administration — ongoing workflow
The scene library must be data-driven and editable after launch: new scenes are created in ChatGPT on demand, then uploaded without touching Git or redeploying the site. In the authenticated admin area, provide a scene uploader with PNG validation, name, palette/style tags, frame layout/count and optional frame-finish metadata. Show the uploaded background on an interactive editor where the owner draws/resizes each empty-frame aperture (normalised coordinates; undo/reset and precise adjustment), selects fit and orientation, and previews using existing catalogue PNGs. Save as draft, review alignment and publish to relevant product/collection/gallery routes; allow scene selection, reordering, archival and revision without breaking existing product references. Store scene images and metadata separately from the application bundle, with appropriate access controls. Initial prototype may use a small sample of scenes and a local draft editor; persistent authenticated publishing is required before commercial launch. No need to design all possible room styles before development.

## Proposed storefront scope
1. Responsive homepage with featured collections, colour-led discovery, and routes to individual prints and gallery builder.
2. Catalogue filterable by palette, subject, destination, orientation and mood; combine filters without empty or misleading results.
3. Individual print detail: photographs, description, available sizes and frame/finish options, realistic room mock-ups, related prints/collections.
4. Curated collections as products: pairs or sets, exact member images, configurations, price/size and layout previews. Options to buy individual prints separately.
5. Basic gallery builder: templates (pair, triptych, mixed orientation, statement), choose/reorder photographs, choose frames and sizes, review proportions and entire bundle. Keep realistic aspect ratios and relative scale. Custom room upload and AI recommendations are later ideas, not MVP requirements.
6. Basket and checkout preview with consistent configured items and prices. No live payments or orders during prototype.
7. Private catalogue administration for publish/hide, upload and metadata, collection membership, prices, featured products and order management; authentication required before any live administration.
8. About, help/sizing/framing/delivery/returns. Do not invent guarantees or operational details before suppliers are selected.
9. Mobile-first responsive website with full desktop/mobile feature parity, search-engine-friendly pages and shareable product/collection URLs. Native apps and PWA installability are out of scope.

## Proposed technology
Cloudflare hosting; Cloudflare Pages is the initial proposed storefront hosting route, with Workers, R2 and D1 considered when dynamic features require them. Stripe and print-on-demand fulfilment provider candidates are proposals, not activated services. Start with a low-complexity demo catalogue and local preview. Confirm live architecture, pricing, privacy, payment and fulfilment separately before launch.

## Prototype acceptance
- Uses the D1 logo, selected Colour Studio concept B and the locked headline "A world of places. A spectrum of colours." with a clear brand hierarchy, distinct collection palettes and Scandinavian-inspired styling.
- Shows individual prints, collections, and the colour-led discovery path using original approved public derivatives or unmistakably labelled placeholders.
- Major browsing paths and basic gallery layout controls work on phone and desktop, with readable navigation and keyboard-accessible controls.
- No broken links, misleading inventory/purchase claims or live checkout. Record validation and acceptable omissions.
- Actual commercial launch is a separate milestone: confirmed domain/trademark, catalogue rights/quality, pricing, print supplier, payment processing, privacy and customer policies, and order/fulfilment validation.
