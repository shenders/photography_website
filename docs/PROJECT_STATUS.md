# Project status — Spectraveller Studio
Last updated: 22 December 2026

## Objective and definition of done
Deliver a polished, mobile-first, non-transactional storefront for **fixed, framed photographic wall-art collections**, discovered primarily through palette and secondarily through theme. Customer chooses collection and quantity only. Commercial launch is separate (PRODUCT_SPEC.md).

## Completed milestones
- 21 December: first storefront prototype (remote commit 03cbff9), six illustrative artworks and four empty-frame generated backgrounds with mapped apertures. Source PNGs separate and unchanged. 10/10 automated checks passed; browser sign-off remained outstanding.
- 22 December: owner clarified differentiation is the complete designed collection, including individual print sizes, framing and arrangement. At that stage palette was the sole discovery category; no standalone prints, gallery builder, extensive filters or customer customisation.
- Implemented simplified mobile-first homepage, one shop navigation path, two populated palette pages (Amber and Sage), fixed collection details, dimensioned proportional arrangements, informational member imagery and collection-only basket. Eight public static pages. Legacy print/gallery/collection index routes redirect to Explore the Spectrum. Unpopulated palette metadata retained internally, not shown.
- Each sample collection stores fixed artwork membership, per-member print and outer-frame dimensions, x/y position, frame finish, mount and complete-set demo price. Golden Hour footprint 92 × 32 cm, Quiet Horizons 68 × 22 cm; these are provisional examples. The model supports unequal sizes.
- Scene Studio preserved in separate local-only dist-studio output; normal public build excludes route, script and scene metadata. No authenticated persistent publishing yet. Existing generated PNGs unchanged.
- No checkout, DNS, hosting configuration or commercial launch actions.
- Owner review: second prototype still looks too busy; desktop tagline is oversized and competes with the artwork. Created [Jason](../agents/JASON.md) as specialist visual design/UX director to lead the next design review. No website presentation changes in this documentation milestone.

- Jason iteration 3: smaller tagline, clean sans-serif hierarchy, larger collection-first hero, neutral continuous background and compact swatch navigation; removed the repeated featured-collection gallery. Added concise first-person founder introduction about studying spectra, a fuller About page and data-driven, explicitly illustrative colour harmony/interior notes on both sample products. No asset edits or new commerce features. Founder and collection copy are draft wording for owner review.

- Owner approves iteration 3 layout; typography refinement uses the exact Montserrat Regular from the logo, self-hosted with Bold for functional emphasis. Maintained grids, copy, asset composition and navigation. Tested font packaging, licence and preload; browser visual review remains outstanding.

- Added [Julie](../agents/JULIE.md) as the specialist brand and product strategy director, registered alongside Jason. Julie advises on customer value, positioning, colour-led curation, offer and commercial validation; Jason owns website design/UX. No changes to the approved product model, brand assets, website or existing launch priorities.

- Owner approves Montserrat fonts and, after Julie strategy discussion, approves secondary theme discovery: collections may originate from any coherent subject/place/atmosphere/composition as well as colour. Colour grading remains the signature. Implemented a compact text-link row beneath palette swatches, a theme index and populated theme pages reusing the same collection cards/URLs. Sample tags: Golden Hour features coastal, woodland and architecture; Quiet Horizons features mountains and countryside; Cityscapes hidden (no matching collection). Assumed prototype subject tags for review, not final taxonomy. Optional and multiple tags supported. Existing hero, typography, gallery/collection product data, basket and image assets unchanged. Updated both persona guides and project specification.

- Added [Albert](../agents/ALBERT.md) as the principal photographic art director and colour specialist, registered alongside Julie and Jason. Albert advises on Lightroom editing, colour science, collection cohesion, fixed framing and arrangement, interior compatibility, print preparation and proofing. Existing brand, product model, website code and launch priorities unchanged.

- Added [Lucy](../agents/LUCY.md) as Stuart's executive partner, registered with the specialist team. Lucy integrates team progress and evidence, challenges assumptions, advises on tactical priorities and business operations, and prepares concise handoffs. No new business decisions, deadlines, website changes or launch commitments.

- Owner appoints [Rachel](../agents/RACHEL.md) (Operations and Production Director: production feasibility, procurement, cost inputs, physical quality control, packaging and fulfilment) and [Sophie](../agents/SOPHIE.md) (Marketing and Growth Director: creative storytelling, organic audience development, campaign planning and demand testing). Both registered in root agent instructions and Lucy's team remit; Julie retains brand strategy and pricing advice, Albert creative/photographic product advice, Jason website UX, and Stuart final approvals. No supplier commitments, marketing publication, expenditure, website or launch-scope changes. Technology and finance appointments remain deferred.

## Validation and outstanding blocker
- 16/16 automated tests pass: public pages and links, absence of print/gallery/configurator routes and controls, fixed product model, palette/theme filtering, shared product-card identity, optional/multiple tags, geometry/footprints, room compatibility, collection-only basket totals, legacy redirect configuration and studio/public separation, SHA-256 equality of all PNG inputs and build outputs.
- Node static build and JS syntax checks pass. HTTP smoke check passed for 12 public pages, an inactive theme returning 404 and local font asset. Browser acceptance remains outstanding: system Chromium has no executable payload and Playwright browser download was blocked (HTTP 403). Updated browser checks for 1440px, 390px and 320px viewport flows, including adding the same product via both routes; the attempt failed at launch because Chromium is missing; no claim of visual or interactive sign-off.
- Actual photography, dimensions, resolution/print quality, framing and final pricing not approved. All sample artwork explicitly illustrative. No customer purchases.

## Highest-priority next action
Owner review of compact theme discovery on desktop/mobile. Layout and typography accepted. Run browser acceptance when Chromium is available, then select a small real collection catalogue and verify print quality per fixed size. Avoid adding features.

## Commercial launch dependencies
Approved public image derivatives, proof print/crop quality, supplier and payment provider, actual prices, authenticated catalogue/scene administration, customer policies, domain/DNS and trademark clearance. Repository is public: never commit private originals or customer data. Further feature expansion not required.
