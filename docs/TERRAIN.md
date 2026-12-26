# Trinidad Lake · Whole lake and South Shore

The model starts at the [group’s pin](SOURCES.md#group-pin-and-logbook). The aerials show a pale gravel track and a point extending into the lake between two curves of shore. When you face north from the pin, the exposed point is on the right. From the surface above the illustrated tree, look back south and it’s on the left.

## Measurement boundary

Use the model to compare views, water levels and example dives. Aerials constrain the shape of exposed land. The underwater slope, shelf, rock garden, tree, animals, tracks and swim are illustrations. There are **no surveyed bottom depths or confirmed underwater targets** in this guide. Even the dry bank changes with erosion, vehicles and water management.

The ruler selects the rendered bed in the detail area. It can measure a straight chord, endpoint depths and a model bearing between two selected positions. A chord can pass through rock or land. It says nothing about the intervening maximum depth, visibility, entanglements or a safe course. The shelves hide for measurement. If a touch hits a shelf, choose again on the revealed bed. A bed zoom retires a scenic view label. Tree, marker and decoration geometry must not pass as soundings.

## Whole lake

[Open Whole lake](https://xasmodeanx.github.io/diveplanner-trinidadco/#lake) to look from the Purgatoire River flats to Trinidad Dam. Each year uses an actual USDA National Agriculture Imagery Program (NAIP) aerial. The marker for the group pin stays at the same coordinates in every photo. The six other markers identify features by eye. They give **no authorization to park or dive**.

| Aerial | USGS elevation for that date, ft NGVD 29 | Estimated area, acres | What to look for |
| --- | ---: | ---: | --- |
| 18 July 2013 | 6,164.29, estimated | 426 | The river channel winding through the western flats |
| 21 September 2019 | 6,182.87 | 694 | Water in the north coves, close to the South Shore track |
| 20 September 2023 | 6,179.62 | 670 | The campground loops and the ramp west of the dam |

The [USGS station](https://waterdata.usgs.gov/monitoring-location/USGS-07124400/) records elevation above a datum. A **depth** would also need the bed elevation at the point in question. The daily record and aircraft exposure can be hours apart. Small differences between photos can reflect alignment, lighting and sediment. Comparing stable land details across these exports showed shifts of up to about two pixels per axis. Do not use the pin as a parking spot, entry, exit or emergency rendezvous without confirmation.

The [Corps rating tables](https://cwms-data.usace.army.mil/cwms-data/ratings?office=SPA&name=Trinidad*) turn a water elevation into whole-reservoir surface area and storage. We applied the same table to all three dates so the comparison uses one basis. These numbers are estimates at the stated levels, independent of the number of green pixels. The graph starts at zero. Metric mode uses 0.3048 m per ft and 0.40468564224 ha per acre.

### Source checks

- Retrieve the [USGS daily values](https://api.waterdata.usgs.gov/ogcapi/v1/collections/daily/items?f=json&monitoring_location_id=USGS-07124400&parameter_code=62614&datetime=2023-09-20T00:00:00Z/2023-09-20T23:59:59Z) for each date in the table. Use station USGS-07124400, parameter 62614, [end-of-day statistic 32400](https://pubs.usgs.gov/of/2003/ofr03123/3.overview.pdf#page=26), feet. All three records were approved. Retain the estimated qualifier for July 2013.
- Request the Corps link with `Accept: application/json;version=2`. Use office SPA, `Trinidad.Elev;Area.Linear.Step;USACE` and `Trinidad.Elev;Stor.Linear.Step;USACE`, both effective 2019-11-01 06:15 UTC. The effective date identifies a rating edition. It does not date a survey. Use the matching row for each elevation, including the hundredths. The 2017 manual describes earlier tables.
- The pin projects to (2531.673, 1233.174) in the photos. The [CPW habitat coordinates](https://cpw.state.co.us/state-parks/trinidad-lake-state-park/trinidad-lake-state-park-park-highlights) at Levsa Cove (37.14199, −104.57747) and Carpios Cove (37.14648, −104.56337) fall inside the corresponding views. The ramp and dam are orientation aids. The dam marker (3008, 704) lies on the visible embankment. Neither a fish habitat nor the [Corps project coordinate](https://cwms-data.usace.army.mil/cwms-data/locations/Trinidad?office=SPA&unit=EN) identifies an outlet.
- [USGS land relief](https://www.usgs.gov/3d-elevation-program) supplies a single backdrop for all dates. Images are draped over it. Open water on the DEM was [flattened](https://www.usgs.gov/ngp-standards-and-specifications/lidar-base-specification-appendix-2-hydro-flattening-reference). At low water some exposed shore therefore appears flat. Land heights are exaggerated twofold relative to 1,888 m NAVD 88. The horizontal scale is approximate. The land mesh and the separate South Shore swim never supply bathymetry to the photos.

### Rebuild the photographs and land

New imports require a source review. Normal builds use the checked-in derivatives and require no download. For an independent import, keep source files in a separate input directory. Coordinates in the following requests are Web Mercator (EPSG:3857) unless specified. All three photos share the west, south, east and north edges −11644800, 4456480, −11637120, 4460576. The size is 3840 × 2048 at two projected metres per pixel, about 1.59 m on the ground at this latitude.

1. Save this [National Map export](https://imagery.nationalmap.gov/arcgis/rest/services/USGSNAIPImagery/ImageServer/exportImage?bbox=-11644800,4456480,-11637120,4460576&bboxSR=3857&imageSR=3857&size=3840,2048&format=jpg&compressionQuality=96&f=image) as `frame.jpg`. The intersecting USDA sheets in this edition record 2019-09-21, including `m_3710452_sw_13_060_20190921` and `m_3710452_se_13_060_20190921`. This service can roll forward. Verify the dates and source hashes on any change.
2. For 2013 and 2023 use the [Planetary Computer NAIP collection](https://planetarycomputer.microsoft.com/dataset/naip) and the request pattern below. Split the frame at x = −11642320 and −11639840. Use inverse Web Mercator to supply the resulting west, south, east, north in degrees. Use sheets sw, sw, se and widths 1240, 1240, 1360 in that order. The item ID is `co_m_3710452_{sheet}_13_{suffix}`. Suffixes are `1_20130718_20131119` and `030_20230920_20240104`. Save west to east as `2013-0.tif` through `2013-2.tif` and likewise for 2023. The three pieces per year are contiguous, with zero missing pixels.
3. Save the [3DEP export](https://elevation.nationalmap.gov/arcgis/rest/services/3DEPElevation/ImageServer/exportImage?bbox=-11644808,4456472,-11637112,4460584&bboxSR=3857&imageSR=3857&size=481,257&format=tiff&pixelType=F32&f=image) as `surface.tif`. The extra eight projected metres on each side align its sample centers with every eighth photograph pixel edge, including the corners. The 481 × 257 grid stores unsigned bytes in row order, rounded metres NAVD 88 minus 1,840. FNV-1a of the decoded bytes is `c016fc55`.

```text
https://planetarycomputer.microsoft.com/api/data/v1/item/bbox/{west},{south},{east},{north}/{width}x2048.tif?collection=naip&item={item}&assets=image&asset_bidx=image%7C1,2,3&dst_crs=epsg:3857
```

Use [the offline converter](../tools/prepare_aerials.py) with Python 3.12 and Pillow 13 with WebP support. It validates the individual input hashes, dimensions and GeoTIFF transforms before completing the import. Compare the output with the reviewed [photo and relief identities](../tests/reservoir.test.cjs). A different encoder or source edition can change the bytes. Check registration, colors, dates and terrain before accepting any replacement.

```sh
set -eu
out=$(mktemp -d)
python3 tools/prepare_aerials.py "$inputs" "$out/rebuilt"
for year in 2013 2019 2023
do
  cmp "$out/rebuilt/trinidad-$year.webp" "assets/trinidad-$year.webp"
done
cmp "$out/rebuilt/relief.js" src/relief.js
node --test tests/reservoir.test.cjs
```

## Sources and reproduction

See [sources and limits](SOURCES.md). The coordinates below describe the local drawing. X increases east, Z south and Y up. All three are in feet. Origin X = Z = 0 is **37.1362093, −104.5615334**. Add **6,120** to Y for feet NGVD 29. The local frame already has north up with zero rotational correction. Plan and the Explore atlas use that orientation. The narrow landscape replay points north to the right using `Site.replay`. Do not reuse the projection of one view in another.

### Surrounding terrain

The [3DEP export](https://elevation.nationalmap.gov/arcgis/rest/services/3DEPElevation/ImageServer/exportImage?bbox=-11641036.6547,4457329.6512,-11638636.6547,4459329.6512&bboxSR=3857&imageSR=3857&size=1200,1000&format=tiff&pixelType=F32&f=image) used a 1,200 × 1,000 cell EPSG:3857 floating-point GeoTIFF, 2 projected metres per pixel. The pin is at image edge coordinates (650, 610). Cell centres require the half-pixel adjustment in [extract_grid.py](../tools/extract_grid.py). This is a local approximation using cos(latitude), about 5.23 ground feet per cell. Convert metres NAVD 88 to feet, subtract the project’s 3.45 ft datum offset and retain samples above 6,190.2 ft NGVD 29. The flat reservoir value near 6,190.14 ft does not measure the bed. Missing cells are zero in the dry-land input only.

- Source GeoTIFF SHA-256 `d2b6d0d6abf534d8afc95067261e9ab476e4ce7536b114a0450a0c8bf1aab757`. A server may regenerate the export. Identify a changed source before considering a new import.
- [Dry-land cache](../tools/trinidad-land.b64) contains row-major signed little-endian 16-bit hundredths of a foot, deflated and Base64 encoded. Only the import step uses Pillow. In an isolated copy, `python3 tools/extract_grid.py --source path/to/source.tif` rewrites the cache after checking the input digest. Normal rebuilds use the cache and Python’s standard library.

### Shoreline interpretation

| Reference | Elevation in ft NGVD 29 | Role |
| --- | ---: | --- |
| 18 July 2013 NAIP | 6,164.29 | Low bank, estimated daily value. Smooth the interpreted edge across columns to avoid projecting steps down the slope. |
| Supplied pin image | Date and stage unknown | Shape of the point and nearby shore used for a representative recreation-pool drawing. |
| 20 September 2023 NAIP | 6,179.62 | Intermediate shoreline. |
| 21 September 2019 USGS aerial | 6,182.87 | Higher water and separation from the track. |

A daily gauge reading is approximate context for an image. The curves in `shore()` are hand-placed controls. The program interpolates a synthetic slope and channel, adds a local hollow and textured shoals, then blends into the land mask. Comparing two drawings cannot establish missing bathymetry. The [historical topo](SOURCES.md#landscape-history-and-art) supplies regional context only.

### Lakewide check

A smaller piece of the lake cannot hold more water than the entire reservoir at the same elevation. In Trinidad 1 the invented channel fell to 6,101.81 ft NGVD 29. It left water in the model at 6,115 ft where the Corps reports zero storage. That revealed a contradiction even though the illustrated route looked plausible.

In Trinidad 2 `illustrated_floor()` lifts the artificial trough below 6,150 ft. It preserves the shallow bank controls and softens the deep hollow close to the story tree. The new minimum of 6,119.00 ft is a **drawing choice**, with no claim about the deepest part of the lake. The actual Corps table starts at 6,115 ft. That row cannot establish a depth at the pin or a maximum depth.

[The regression](../tests/reservoir.test.cjs) assigns each rendered triangle its lowest vertex over the whole triangle to overestimate wet area and volume. The sum includes the detailed mesh and all outer edge fans. It checks 22 levels against published limits. The full comparison at every 0.01 ft from 6,115 to 6,190 tested 7,501 elevations with no overrun. These are *upper bounds for a partial illustration*, never point measurements or a fit to the whole lake.

| Elevation in ft NGVD 29 | Local upper bound in acres | Whole lake in acres | Local upper bound in acre-ft | Whole lake in acre-ft |
| ---: | ---: | ---: | ---: | ---: |
| 6,115 | 0 | 0 | 0 | 0 |
| 6,130 | 84.66 | 97 | 467.08 | 787 |
| 6,177.53 | 297.61 | 642 | 9,968.05 | 16,617 |
| 6,181.32 | 319.78 | 686 | 11,135.51 | 19,142 |
| 6,190 | 389.24 | 786 | 14,265.83 | 25,446 |

An independent integration clipping 654,484 triangles at the Reset water plane yielded about 293.60 acres and 9,787.52 acre-ft in the drawing. Differences from the upper bounds are expected. Surveyed bathymetry would need licensed, dated, georeferenced bottom measurements, a known datum, coverage and uncertainty checks, and an independent review of the affected dive examples.

### Rebuild both tiles

From the repository root in a POSIX shell, write out of tree and compare bytes.

```sh
set -eu
out=$(mktemp -d)
python3 tools/extract_grid.py > "$out/grid.js"
python3 tools/extract_grid.py --basin > "$out/basin.js"
cmp src/grid.js "$out/grid.js"
cmp src/basin.js "$out/basin.js"
node --test tests/domain.test.cjs tests/shore.test.cjs tests/trinidad.test.cjs tests/reservoir.test.cjs
```

| Tile | X, Z of first sample | Columns × rows | Interval | FNV-1a of raw data |
| --- | --- | --- | --- | --- |
| `src/grid.js` | −540, −1180 | 221 × 305 | 5 ft | `8207c975` |
| `src/basin.js` | −2840, −3140 | 286 × 222 | 20 ft | `3957cee2` |

Raw payloads use the same integer convention as land, without deflation. Detail SHA-256 `6dac2974470bc06440d1ec7602708ab96899671cd21a6fc6d240dad3e0e4149f`. Basin SHA-256 `9b185ab1196c84a3b014e3b9d9d0231384e09428fea712e9c29041df35fb6706`. The runtime checks lengths and FNV for accidental damage. The tests compare independent SHA-256 values. The detailed surface uses triangles at 2.5 ft intervals. Coarse cells meet the detailed boundary at column 115, row 98 and connect to every fine edge vertex. A finer display mesh adds no observational accuracy.

## Fixed landmarks and changing shore

[Geography](../src/geography.js) keeps the lake pin (0, 0), point (105, −86), trailhead symbol (276, 1060) and the illustrated objects fixed. The water’s edge follows the first dry crossing of an offshore-to-land probe. The trailhead icon approximates the COTREX listing, not a surveyed building. The road, vehicles and people are illustrative. Water covers the modeled pin at 6,177.97 ft and the gravel tip at 6,178.236 ft. Those thresholds control artwork and dialogue only.

## December shoreline

The [USACE comparison](SOURCES.md#water-and-altitude) uses a preliminary value at 18:30 UTC, 25 December 2026. The screenshot cannot be assigned that level. Try the dated button and both extremes. These control points allow the rendering to be tested after regeneration.

| Level, ft NGVD 29 | Water’s edge X, Z in local ft | Deepest point along example swim | Point exposed |
| --- | --- | --- | --- |
| 6,170 | −82.06, −113.04 | 36.80 ft | Yes |
| 6,177.53 · Reset | −72.55, 23.46 | 44.33 ft | Yes |
| 6,181.32 · 25 Dec | −34.99, 86.33 | 48.12 ft | No |
| 6,190 | 215.34, 169.19 | 56.80 ft | No |

The full Plan and Review use the recreation pool regardless of the sender’s local preview. Water changes clear existing measurement points. The atlas waits for both tiles. A missing or damaged tile must leave the written plan available.

## Display geometry

[Site](../src/site.js) starts the example pair at (−142, 53.53, −204) at Reset, 4 ft below the surface. A curved leg leads past the rock garden (−90, −590), then a tilted 19.5 ft radius circuit around the tree (38, −988) from normalized time 0.36 to 0.64. The pair retraces the leg. Upper water and low water move the shallow section. The return passes 15 ft near 0.894335 at Reset. The story compresses a three-minute pause by a factor of 30. The planning worksheet has its own inputs and timing.

The [tree](../src/snag.js) is rooted in the illustrated bed. Its highest branch lies about 39.06 ft below the example recreation pool. The [shelf](../src/ledges.js) and walleye are near (71, −756) and (69, −768). The bed at that shelf control is Y = 25.007 ft. At the 6,190 ft example it displays about 45.0 ft or 13.7 m deep. These are regression controls, never dive targets.

## Environmental illustration

[Seasonal samples](../src/conditions.js) use seven values from 5 through 65 ft. Interpolate between samples and hold the ends. The mixed winter example is 39°F. Auto uses the invitation month or local month. Water and light previews, vehicle placement, visibility and the distant skyline do not predict real conditions. See the [shore review](engineering/VERIFICATION.md#shore-review) and [open field work](engineering/ROADMAP.md#open-work).
