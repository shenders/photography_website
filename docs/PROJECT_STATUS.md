# Project status — Spectraveller Studio
Last updated: 23 December 2026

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

## Woodland Gold — first real catalogue milestone
- Replaced public sample products with Woodland Gold and archived the sample catalogue internally. Homepage features Woodland Gold; Amber palette and Woodland, Nature and Autumn themes point to one canonical product. The original photographs are individually inspectable and room previews explicitly distinguish the digitally styled interior.
- Exact web-sized WebP photographs and named PNG room background copied unchanged. Normalised apertures use contain pending crop approval (no crop applied). Owner confirmed nominal arrangement 126 × 40 cm with two 8 cm gaps; physical outer-frame/mount and print measurements remain unverified. Collection-specific named palette and fixed walnut-effect RÖDALM frame specification shown. Price null; no purchase action or basket insertion.
- Reusable workflow documented in [COLLECTION_WORKFLOW.md](COLLECTION_WORKFLOW.md). Existing scene metadata retained and walnut added as a local Scene Studio option.

- Owner-requested left photograph replacement: 59387.webp (golden woodland arch), exact supplied preview bytes, identical portrait dimensions and existing aperture fit. Centre and right images, palette and framing unchanged.

- 23 December: replaced all three photo previews with owner-supplied 3:4 / 4:3 crops (left IMG_1770, centre IMG_1776, right IMG_1787). Exact bytes and same composition order; no additional crop. Retained the illustrative room mapping. Verified supplier-listed frame exterior dimensions; 8 cm gaps now give 132 × 42 cm physical footprint (126 × 40 nominal). Centre stock mount matches 4:3 print; portrait stock mount is narrower than 3:4, so final print and mount fit still needs confirmation. See COLLECTION_WORKFLOW.md.

- Owner approved symmetric cropping behind the included IKEA mounts. Updated all three room apertures to cover, with centred extra scaling to approximate the proposed physical print overlap (9 × 12 inch portraits and 16 × 12 inch centre, visible openings 20 × 29 and 39 × 29 cm respectively). Arrangement diagram uses the same crop; individual photo links and source bytes unchanged. Candidate sizes remain provisional until proofing.

## Explore the World — editorial location discovery (23 December 2026)
- Added a subordinate homepage invitation and global navigation to a dedicated map, accessible location list, populated location pages, optional place stories, complete collection cards and uncropped editorial photo links. Locations can link to several collections; collections can appear at several places without duplicate products. No standalone sales.
- Locally hosted Natural Earth public-domain basemap; no map service, API key, tracking or map runtime dependency. Data-driven location tags; publish only confirmed places with tagged photography or a collection.
- No confirmed location supplied yet; map initial state intentionally shows no pins. Owner confirmation of the first place unlocks actual geographic content. [Location workflow](LOCATION_WORKFLOW.md).

## Founder team reference — preview only (23 December 2026)
- Added a discreet footer link to /team/, with Lucy, Julie, Albert, Jason, Rachel and Sophie, accurate role summaries, example questions and expandable ChatGPT activation prompts. All are explicitly AI personas, not employees. No commerce or brand presentation changes.
- **Pre-release requirement:** set Cloudflare build command to `npm run build:without-team` (or pass `--hide-team` to the builder); both page and links are excluded. The flag and the clean rebuild are tested. Retain the AI profiles in Git.

## Central brand voice — 23 December 2026
- Established [BRAND_VOICE.md](BRAND_VOICE.md) following Stuart's discussion with Julie. The agreed direction is personal, straightforward, conversational and informed by genuine photographic and scientific curiosity. Prefer useful location facts to sentimental stories by default; selective true photographic experiences are welcome. North Ayrshire is context, not a mandate to imitate a dialect. The recognition test is whether someone who knows Stuart would recognise his voice.
- Linked the guide as mandatory for all customer-facing website and marketing copy in root AGENTS.md and Julie's profile. Julie owns the shared guide; all specialists use it. No existing website copy, visual design, catalogue or commercial terms changed in this documentation milestone. Existing public text still needs review against the new guide; incorporate this into the next website copy review, with founder approval of first-person statements.

- Website copy review: applied BRAND_VOICE.md across the homepage, palette and theme discovery, map and location templates, product details, About/help, basket and preview labels. Woodland Gold uses Stuart’s supplied three-paragraph blurb verbatim, with a short neutral description for metadata. Removed redundant older design notes; retained the locked headline, discovery labels and all technical and commercial facts. Revised surrounding first-person About wording is a draft for Stuart to review; no new personal anecdotes or claims.

## Optional room colour preview — 23 December 2026
- Woodland Gold detail page has a collapsed “Try it in your colours” control, optional wall and sofa swatches, custom colour pickers and reset. Independently traced alpha masks exclude frames and foreground objects; the browser applies luminance-based recolouring only to the room background, retaining texture and shadows. The original room, individual artwork, frame crop and product specifications are unchanged.
- Scene metadata and mask files support any future room with optional surfaces; no configurator, basket options, new generated imagery, or external services. Colours are illustrative and fine mask edges may be imperfect. Locally rendered contrasting sage wall/blue sofa mask composite inspected; browser wrapper exists but Chromium executable is missing, so actual interactive desktop/mobile verification remains outstanding. Browser regression checks added for independent colours/reset and responsive overflow.

- Owner confirms the room colour feature works well and requests broader choices. Expanded from five to fourteen presets per region using UK sofa and paint colour families as inspiration, including purple, pink, red, orange, yellow, teal and additional neutrals. Swatches remain grouped by surface and wrap on smaller screens. Masks, recolouring, reset, custom picker and product details unchanged; build checks cover all 28 labelled presets.

## Validation and outstanding blocker
- 26/26 automated tests pass, including 12 public preview routes (11 without the team page), identical product cards across both discovery paths, three direct photo links, exact aperture geometry, asset byte equality, studio/public separation, fixed layout, price-null basket protection, world map routes, founder team reference and removal option, and fixture-based multi-place/portfolio-only routing, and previous priced basket logic against archived examples. Source snapshot built locally from current GitHub files; old unused sample binary assets were not fetched for local visual testing. Original WebP/PNG Git blob hashes match local files.
- Browser acceptance was attempted using Playwright but the browser executable is missing; system Chromium is also absent and cloud browser cannot reach local loopback. Updated browser suite targets 1440/390/320 px and checks all routes, photographs, overflow and disabled purchasing. Actual desktop/mobile visual sign-off remains outstanding.
- No commercial launch, payments, orders or DNS changes. Price, proof prints and final print/mount fit are outstanding; centred website mount crop approved; source files unmodified.

## Highest-priority next action
Confirm the photographic location of Woodland Gold, then review the deployed preview on desktop and mobile. Verify physical print/mount fit (particularly the portraits) before production. No feature expansion is necessary.

## Commercial launch dependencies
Proof print/crop quality, physical print and mount fit, supplier and payment provider, actual prices, authenticated catalogue/scene administration, customer policies, domain/DNS and trademark clearance. Remove the preview team reference before commercial launch (see above). Repository is public: never commit private originals or customer data.
