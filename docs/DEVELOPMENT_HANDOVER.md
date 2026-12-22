# Development handover — Spectraveller Studio

> Historical first-prototype brief (21 December 2026). The owner revised the product model on 22 December: fixed framed collections only, palette-led discovery (later broadened with secondary theme discovery), no individual prints, gallery builder or customer configuration, Scene Studio local-only. For current requirements see AGENTS.md, PRODUCT_SPEC.md and PROJECT_STATUS.md.

Date: 21 December 2026
Repository: shenders/photography_website
Branch: main
Status: design decisions agreed; implementation not started.
Domain: spectravellerstudio.co.uk (owner reported registration; DNS and hosting not yet verified).

## Start here
Read AGENTS.md, docs/PRODUCT_SPEC.md and docs/PROJECT_STATUS.md in full. They are the authoritative source of requirements; this handover defines the first implementation milestone. Review existing files/history before making changes. Do not revisit settled branding or request decisions already recorded.

## Objective
Deliver a polished, responsive, non-transactional first storefront prototype for original photographic wall art, centred on curated colour palettes and coordinated print sets. The photography supplies the source material; deliberate editing and curation create the product. The user wants a functional deliverable, not an extended design exercise.

## Design reference
Approved direction is concept B — The Colour Studio from the existing design board titled "Three Travel Art Homepage Concepts.png" (in the owner's ChatGPT Library; the owner can attach it in a fresh thread). It is the middle design. The earlier "Spectraveller Studio website concept board.png" is a secondary reference for mobile and product/room presentation; do not default to the generic homeware-store homepage.

- Use the actual D1 SVG at assets/brand/spectraveller-studio-logo.svg; PNG backup and palette details are in assets/brand/.
- Compact cream/linen header, charcoal lettering, logo at left, intuitive mobile menu, search and basket as appropriate. Main navigation: Prints, Collections, Explore the Spectrum, Gallery Builder.
- Hero: exact heading "A world of places. A spectrum of colours." and concise supporting copy explaining original photography thoughtfully edited into complementary wall art. Show several different photographs with their own palette swatches; use subtle spectrum accents, not a literal rainbow or distracting graphics. Prominent colour-led discovery action. Show genuine artwork composition rather than a generic sofa-dominated hero.
- Follow with colour-led browsing and coordinated product collections using realistic room previews. Use warm neutral backgrounds, restrained editorial serif headings and contemporary sans-serif UI; no stock-photo marketplace look, unnecessary decoration, invented customer testimonials or personal travel diary emphasis.
- Use real owner-approved catalogue assets when supplied; otherwise clearly labelled illustrative placeholders. Never represent generated imagery as original photography.

## First milestone — prototype
1. Scaffold a maintainable responsive website suitable for Cloudflare deployment. Choose a simple appropriate stack with shareable URLs and SEO-friendly public content; document rationale and run/build instructions. No PWA or native app.
2. Implement the homepage, Explore the Spectrum, browsable prints/collections, individual/collection product detail and a basic gallery builder with proportionate layouts and demo basket. Use a small data-driven sample catalogue; do not make final prices or product availability claims.
3. Implement a reusable deterministic room-scene compositor. Background PNGs already contain the physical frames and empty apertures; artwork PNGs are separate, unmodified source assets. Use normalised aperture geometry and explicit fit/crop behaviour, never stretch or generatively re-render artwork. Keep demonstrated frame arrangements proportionate.
4. Include a small scene-library workflow demonstration: upload an empty-frame PNG, visually mark rectangular apertures, name/tag, preview using separate artwork, save a draft locally. Make the data model ready for authenticated persistent scene and catalogue administration without code changes or redeployment. Start with a handful of scene examples, not every layout or palette.
5. Validate the prototype using phone and desktop viewports, key navigation and filtering, collection/product configuration, gallery-builder interactions and image/aperture alignment. Verify that replacing artwork changes only its layer; no altered source content. Check accessible controls, no major overflow/broken navigation, and build success. Document how to run it and any deferred functionality.

If additional illustrative visuals are needed, use ChatGPT image generation for standalone empty-frame room PNGs and separately sourced/clearly labelled demo artwork. Do not feed the owner's artwork into generation. Prefer straight-on scenes so placement is deterministic.

## Not part of the first milestone
No public launch, paid services, live checkout, supplier orders, domain/DNS changes, native apps, PWA, room-photo upload, or automated recommendations. Real catalogue, final product pricing, print provider, Stripe, store policies, trademark clearance, and authenticated persistent admin (including scene uploads and catalogue publishing) are dependencies for later commercial launch, not reasons to delay the first prototype. Cloudflare Workers/R2/D1 remain options, not mandatory premature infrastructure.

The repository is public: never commit private originals, customer data, secrets, or credentials. Use only authorised public assets/demo files. Keep authoritative PNGs unchanged and securely separate from public preview derivatives.

## Finish line and delivery
A working locally runnable prototype with build checks and meaningful functional validation; no live payment or misleading sales claims. Commit the milestone to Git (report branch and commit SHA), update docs/PROJECT_STATUS.md with completed checks, blockers, acceptable limitations and one highest-priority next action. Provide a preview or clear local run instructions and a concise summary for owner review. Stop once this milestone is achieved rather than adding speculative scope.
