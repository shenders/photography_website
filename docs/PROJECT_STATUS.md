# Project status — Spectraveller Studio
Last updated: 21 December 2026

## Objective and definition of done
Deliver a polished, responsive, colour-led non-transactional storefront prototype; commercial launch is separate (PRODUCT_SPEC.md). First milestone: static site, individual and collection pages, colour discovery, gallery, demo basket, local visual scene library, source-preserving compositor and desktop/mobile validation.

## Completed
- Brand and locked Colour Studio concept B, D1 logo, exact headline and palette-led product presentation implemented.
- Built 16 independent static pages with navigation, metadata, six illustrative print records, two curated collections, six palette routes, combined filters including subject/location/orientation/mood/search, configuration sizes and finishes, gallery statement/pair/triptych/mixed templates, demo basket and help.
- Four original generated empty-frame PNG scenes (landscape single/pair, portrait single, mixed trio); mapped normalised axis-aligned openings, separate generated illustrative artwork PNGs. Cover/contain CSS applies only inside aperture. Realistic scenes remain fixed natural oak; separate proportional schematic reflects chosen demo size/finish. No owner originals used.
- Local scene studio: PNG upload validation, drawing or precise rectangle input, undo/reset, fit, artwork selection, scene tags, draft save/load. Published sample metadata is separate from artwork and prepared for future storage/API migration.
- No live checkout, DNS changes, subscriptions, or public deployment. Prototype explicitly labels example prices and generated art, with noindex/nofollow.

## Validation and remaining blocker
- Node 24 build successful; all 10 automated tests pass: 16 static pages and internal resource routes, PNG dimensions, valid aperture geometry and compatible collections, filters, template compatibility, dimensions, configuration price and basket identity/totals, exact SHA-256 equality of all artwork and room PNGs in source vs build.
- Local HTTP server served homepage and JavaScript successfully. Inspected every empty room background and manually mapped aperture interior edges. Syntax checked client module.
- **Browser acceptance remains outstanding:** this execution environment has Playwright but no actual Chromium executable (/usr/lib/chromium/chromium missing); separate browser cannot access the sandbox-local preview (connection refused). Desktop/mobile visual alignment, overflow, interactive flow and keyboard behaviour are consequently not yet signed off. A repeatable Playwright acceptance script for both viewports is included in tests/browser.cjs. Do not treat static/unit test results as browser verification.
- Gallery builder currently uses one size/finish for all prints; fixed orientation slots reorder compatible artworks only. No generated room example for landscape triptych; proportional schematic is provided. Uploaded local drafts use browser storage and a 3 MB PNG cap. No persistent authentication/publishing. These are acceptable prototype limitations, not commercial launch features.

## Commercial launch dependencies
Actual approved catalogue/public derivatives, final palette assignments/pricing, supplier and payment provider, authenticated persistent scene/catalogue admin, customer policies, domain/DNS and trademark clearance. Repository is public: never commit private originals or customer credentials. Domain spectravellerstudio.co.uk reported registered, not verified.

## Highest-priority next action
Run the included desktop/phone browser acceptance tests and review the homepage locally with the owner. Fix any real blockers found, then approve visual direction and use approved public catalogue derivatives for next milestone. No launch until separately authorised.

## Optional later
Additional scene styles and layouts, automated colour suggestions, customer room upload, expanded product catalogue.
