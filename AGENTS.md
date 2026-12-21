# Spectraveller Studio — Agent instructions

## Project purpose
Build a premium, independent photographic wall-art storefront, based on Stuart Henderson's original travel photography. Spectraveller remains the personal Instagram/photography identity; **Spectraveller Studio** is the commercial brand. The goal is to sell individual prints and thoughtfully curated multi-print collections for contemporary interiors, not simply to host a photographer's portfolio.

## Locked decisions (21 December 2026)
- Name: **Spectraveller Studio**, exactly spelled with double l. The original "Spectra" reference comes from the founder's interest in spectroscopy; the commercial identity expresses this through colour-led curation.
- Visual theme: Scandinavian boutique + Modern Explorer; warm linen, natural oak, warm neutrals, muted earth colours, ample whitespace, refined contemporary typography and photography-led layouts.
- Logo direction: D1, a single-line title-case wordmark with five short, rounded muted spectrum strokes centred beneath. No mountain, globe, camera, rainbow or mascot in the primary logo. Use the approved direction consistently; do not redesign without approval. Production assets live in `assets/brand/`.
- Positioning: "Inspired by places. Curated through colour." Proposed brand tagline; "Bring the world home." remains suitable alternate marketing copy.
- Colour curation is a core differentiator, not merely a secondary product filter. Offer both place-led and colour/mood-led discovery. Create coordinated collections across places and subjects where the palette, grading and composition work together.
- Preserve original photography and portfolio edits. Use non-destructive collection-specific Lightroom virtual copies/presets as appropriate; do not force unsuitable photographs into a palette, invent details, or compromise natural appearance. Never pass AI mock-up imagery off as the photographer's original work.
- Cloudflare-based responsive website only, with the same shopping functionality on desktop and mobile. No native app or PWA/installability work in scope. Prioritise search-engine visibility and shareable product/collection links. Revisit app development only if the owner explicitly approves a future scope change.

## Workflow and scope
Read `docs/PROJECT_STATUS.md` and `docs/PRODUCT_SPEC.md` before implementation. Record meaningful milestones, acceptance checks, known limitations and next actions in project status. Distinguish design agreements from proposals and operational launch requirements. Prefer the simplest robust implementation and finish a validated milestone rather than continuously polishing. Keep source control current.

Do not acquire domains, subscribe to paid services, activate payments, publish a public storefront, or send print orders without explicit owner authorisation. The repository is public: never commit originals, customer data, account secrets or private information. Use suitable approved low-resolution catalogue derivatives for public previews and protected originals for fulfilment. Domain and trademark clearance remain unverified.

Maintain accessibility, responsive behaviour, clear product specifications, and realistic preview crop/scale. Mark all placeholder products and demo prices; do not present them as available for purchase. Test important flows and state limitations honestly.
