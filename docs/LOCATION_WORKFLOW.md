# Explore the World — location workflow

The editorial map is a third discovery path, subordinate to the primary palette and secondary theme routes. It is not another shop. Visitors can discover the places behind photography, explore the full photographs and follow associated complete collections to their canonical product URLs. An editorial photograph is never an individual product.

## Add a location
In `data/catalogue.json`, add a record to `locations`:
- `id`: stable lowercase slug, e.g. `example-region` (example only).
- `name`: owner-confirmed location label.
- `latitude`, `longitude`: representative decimal-degree coordinates for the named place (a region or country centroid is sufficient; never expose private locations).
- Optional `story`: short, owner-approved description.

Add the location ID to the optional `locationIds` array on one or more artwork records and/or collection records. A collection automatically appears in each place associated with any of its members, and may also have explicit location tags. Only places with at least one associated photo or collection are published; unused location records are hidden. A collection appears once per location even when multiple members share the location. Collections link back to their associated places. For portfolio-only photographs add an approved web-sized preview to public/images/art and a print record with no collection membership; add the location tag and optional story. The individual photo can be inspected but not purchased.

The map uses a local 1440 × 720 equirectangular PNG (longitude -180 to +180, latitude +90 to -90). Marker positions use the same linear projection. The underlying coastline is derived from the 1:110m Natural Earth land polygons (public domain): https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_110m_land.geojson ; terms: https://www.naturalearthdata.com/about/terms-of-use/. No national borders are displayed. Markers link to location pages; the text list is an equivalent accessible navigation fallback, including if future nearby markers overlap. No map API, account, script or remote asset requests.

## Acceptance
- Run npm test and npm run build. Existing tests validate tags, coordinate range, canonical links and editorial-only locations in isolated fixtures. Verify actual places against owner information before release.
- Inspect /world/ and every new location route on desktop and phone; the browser test suite checks map navigation and screenshots when Chromium is installed.
- No pricing or other commercial settings change.
