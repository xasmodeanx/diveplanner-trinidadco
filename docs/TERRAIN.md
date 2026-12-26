# Trinidad Lake · South Shore model

The model starts at the [group’s pin](SOURCES.md#group-pin-and-logbook). The aerials show a pale gravel track and a point extending into the lake between two curves of shore. When you stand by the pin facing north, the point is on the right. From the surface above the illustrated tree, look back south and it’s on the left.

## Measurement boundary

Use the model to compare views, water levels and example dives. Aerials constrain the shape of exposed land. The underwater slope, shelf, rock garden, tree, animals, tracks and swim are illustrations. There are **no surveyed bottom depths or confirmed underwater targets** in this guide. Even the dry bank changes with erosion, vehicles and water management.

The ruler selects the rendered bed in the detail area. It can measure a straight chord, endpoint depths and a model bearing between two selected positions. A chord can pass through rock or land. It says nothing about the intervening maximum depth, visibility, entanglements or a safe course. The shelves hide for measurement. If a touch hits a shelf, choose again on the revealed bed. A bed zoom retires a scenic view label. Tree, marker and decoration geometry must not pass as soundings.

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

### Rebuild both tiles

From the repository root in a POSIX shell, write out of tree and compare bytes.

```sh
set -eu
out=$(mktemp -d)
python3 tools/extract_grid.py > "$out/grid.js"
python3 tools/extract_grid.py --basin > "$out/basin.js"
cmp src/grid.js "$out/grid.js"
cmp src/basin.js "$out/basin.js"
node --test tests/domain.test.cjs tests/shore.test.cjs tests/trinidad.test.cjs
```

| Tile | X, Z of first sample | Columns × rows | Interval | FNV-1a of raw data |
| --- | --- | --- | --- | --- |
| `src/grid.js` | −540, −1180 | 221 × 305 | 5 ft | `fc8a76d4` |
| `src/basin.js` | −2840, −3140 | 286 × 222 | 20 ft | `ee7018df` |

Raw payloads use the same integer convention as land, without deflation. Detail SHA-256 `cee5fe0fe5d3011d0f626ba0b67d8198cc9a97eeca867a4dc473111ccb25d01a`. Basin SHA-256 `21ca058f8dad72fd4f1fd97e1e09c12374b186ef79429043393248ca2836f2f4`. The runtime checks lengths and FNV for accidental damage. The tests compare independent SHA-256 values. The detailed surface uses triangles at 2.5 ft intervals. Coarse cells meet the detailed boundary at column 115, row 98 and connect to every fine edge vertex. A finer display mesh adds no observational accuracy.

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
