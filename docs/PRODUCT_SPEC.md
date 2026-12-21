# Spectraveller Studio — Product specification
Date: 21 December 2026

## Brand and catalogue
The agreed brand and working rules are in AGENTS.md. The D1 logo is in assets/brand/; use its vector SVG in the web header. The original portfolio remains distinct from edited, colour-coordinated product derivatives. Provide collection-specific grades where warranted, keeping real photographic detail intact.
The selected homepage concept is B — The Colour Studio. Use the exact primary headline "A world of places. A spectrum of colours." with supporting copy about original photography thoughtfully edited and curated into complementary wall art collections. Keep the presentation product-led rather than travel-diary-led; display individual collection palettes, not a single universal palette. Retain the Scandinavian warmth, D1 logo and realistic interior previews. Colour-led discovery ("Explore the Spectrum") should be a first-class homepage route, alongside subject/destination discovery and curated collections. Initial illustrative palettes include Amber, Sage, Azure, Terracotta, Slate and Linen; names and actual image assignments are not yet final. Palette tags should reflect the rendered product derivative, not just the original photograph. Store human-curated colours as metadata; automatic matching is optional.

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
