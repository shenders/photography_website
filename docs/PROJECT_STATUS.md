# Project status — Spectraveller Studio
Last updated: 22 December 2026

## Objective and definition of done
Deliver a polished, mobile-first, non-transactional storefront for **fixed, framed photographic wall-art collections**, discovered through palette. Customer chooses palette, collection, quantity only. Commercial launch is separate (PRODUCT_SPEC.md).

## Completed milestones
- 21 December: first storefront prototype (remote commit 03cbff9), six illustrative artworks and four empty-frame generated backgrounds with mapped apertures. Source PNGs separate and unchanged. 10/10 automated checks passed; browser sign-off remained outstanding.
- 22 December: owner clarified differentiation is the complete designed collection, including individual print sizes, framing and arrangement. Palette is the sole discovery category; no standalone prints, gallery builder, extensive filters or customer customisation.
- Implemented simplified mobile-first homepage, one shop navigation path, two populated palette pages (Amber and Sage), fixed collection details, dimensioned proportional arrangements, informational member imagery and collection-only basket. Eight public static pages. Legacy print/gallery/collection index routes redirect to Explore the Spectrum. Unpopulated palette metadata retained internally, not shown.
- Each sample collection stores fixed artwork membership, per-member print and outer-frame dimensions, x/y position, frame finish, mount and complete-set demo price. Golden Hour footprint 92 × 32 cm, Quiet Horizons 68 × 22 cm; these are provisional examples. The model supports unequal sizes.
- Scene Studio preserved in separate local-only dist-studio output; normal public build excludes route, script and scene metadata. No authenticated persistent publishing yet. Existing generated PNGs unchanged.
- No checkout, DNS, hosting configuration or commercial launch actions.

## Validation and outstanding blocker
- 12/12 automated tests pass: public pages and links, absence of print/gallery/configurator routes and controls, fixed product model, palette filtering, geometry/footprints, room compatibility, collection-only basket totals, legacy redirect configuration and studio/public separation, SHA-256 equality of all PNG inputs and build outputs.
- Node static build and JS syntax checks pass. Browser acceptance remains outstanding: previous environment lacked a working Chromium binary, and the current environment again lacks that binary. Browser test updated for 1440px, 390px and 320px viewport flows; no claim of visual or interactive sign-off.
- Actual photography, dimensions, resolution/print quality, framing and final pricing not approved. All sample artwork explicitly illustrative. No customer purchases.

## Highest-priority next action
Owner review of the simplified mobile storefront and the desktop layout; execute repeatable browser acceptance checks with an available Chromium installation. Fix genuine blockers, then select a small real collection catalogue and verify print quality per fixed size.

## Commercial launch dependencies
Approved public image derivatives, proof print/crop quality, supplier and payment provider, actual prices, authenticated catalogue/scene administration, customer policies, domain/DNS and trademark clearance. Repository is public: never commit private originals or customer data. Further feature expansion not required.
