# Trinidad Lake · Whole lake and South Shore

The model starts at the [group’s pin](SOURCES.md#group-pin-and-logbook). The aerials show a pale gravel track and a point extending into the lake between two curves of shore. When you face north from the pin, the exposed point is on the right. From the surface above the illustrated tree, look back south and it’s on the left.

## Measurement boundary

Use the model to compare views, water levels and example dives. Photographed shorelines, fishing contours and the old river course constrain the estimated slope. The rock shelves, garden, tree, animals, tracks and swim are illustrations. There are **no surveyed bottom depths or confirmed underwater targets** in this guide. Even the dry bank changes with erosion, vehicles and water management.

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
| 18 July 2013 NAIP | 6,164.29 | Lowest photographed edge on both banks. The daily level is estimated. |
| Supplied pin image | Date and stage unknown | Shape of the point and nearby shore used for a representative recreation-pool drawing. |
| 20 September 2023 NAIP | 6,179.62 | Intermediate shoreline. |
| 21 September 2019 NAIP | 6,182.87 | Higher water and separation from the track. |

A daily gauge reading gives approximate context for an image. Photo dates and the [source checks](#source-checks) above are independent of the Reset setting. The hand-placed curves follow the major banks. The camera follows a moving waterline.

### From fishing contours to a local bed

Face north from the group pin. The western shelf extends farther into the lake than the eastern slope. Beyond it, the bed broadens along the old river valley before rising toward the north shore. These are the large features to compare. The exact depth under a diver is unknown.

**Fishing chart.** We inspected the [Trinidad Lake chart on FisherMap](https://usa.fishermap.org/depth-map/trinidad-lake-co/) in feet on 25 December 2026. The view credited Garmin/Navionics. We could not establish a survey date, chart edition or reference water elevation. A depth label, including the advertised 72 ft maximum, cannot be subtracted from the recreation pool to locate the bottom. The [i-Boating listing](https://www.gpsnauticalcharts.com/main/nautical-chart/us_aa_co_lake_trinidad_co-lake-trinidad-nautical-chart.html) did not establish the missing reference either.

At zoom 16, the scale read about 1,966 ft across 315 screen pixels. Use the campground road loop and the northern end of the dam to align the view with the aerials. Check the road against [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). Allow for line thickness, different shorelines and registration. The chart suggested a longer western flat, a faster drop east of the pin, a broad low band and a steep opposite bank. We used those relationships to shape the profiles below the 2013 edge. The site uses no chart images, tiles, copied contour lines or live map service.

**Older channel.** We located the former Purgatoire River on the [1951 USGS Trinidad quadrangle](https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/HistoricalTopo/PDF/CO/24000/CO_Trinidad_401980_1951_24000_geo.pdf), scale 1:24,000, 20 ft contour interval. The printed map uses NAD 27. For a local check near the pin the [NOAA datum conversion](https://www.ngs.noaa.gov/web_services/ncat/lat-long-height-service.shtml) from NAD 83 to NAD 27 shifts latitude about −0.000017° and longitude +0.000544°. We approximated WGS 84 by NAD 83 at this scale. On that PDF the pin is near (792, 371) points from the lower left, with about 27.8 ground feet per point. The river guides the bend in plan. Clearing, erosion and sedimentation limit what survives underwater.

**Interpolation.** In [the generator](../tools/extract_grid.py), each dated pair of banks bounds the main pool. Use distance to the nearest segment so a narrow point does not project all the way across the lake. Place a separate low-water island west of the pin. Retain the group's point shape at Reset near the pin. Weight the old river three parts to one part mid-channel, smooth along the bend and keep it inside the modern banks. The estimated drop below the 2013 edge starts around 22 ft at the west of the tile and reaches 36 ft toward the dam before adjustment. The western shelf and steeper eastern break blend across the point. Both banks limit the drop where water narrows. `LOWER` and `UPPER` redistribute heights in the unobserved ranges to satisfy the [area checks](#lakewide-check). The intermediate bank rises more steeply toward the 2019 edge. All weights, widths and offsets are model choices. The DEM supplies exposed land only.

### Profile and shoreline checks

Start at the pin and sample the displayed surface for 2,300 ft of **northward offset**, every foot. At offset *n* use Z = −*n* and X = −*n*/2, 0 or +*n*/2. Find the first crossing halfway from the pin’s bed elevation down to the minimum elevation along each section. Keep the original elevations even when the pin is dry. This cancels a constant chart-level offset. The width below is the longest continuous interval within 2 ft of the low point, also measured northward.

| Direction | Approximate visual halfway band, ft north | Trinidad 2 crossing | Trinidad 3 crossing | Near-bottom width, old → new |
| --- | ---: | ---: | ---: | ---: |
| Northwest · 333.4° | 1,200–1,350 | 649 | 1,144 | 111 → 539 |
| North · 000° | 780–980 | 662 | 773 | 97 → 460 |
| Northeast · 026.6° | 670–860 | 612 | 668 | 118 → 425 |

These are broad visual comparisons used during fitting. The new crossings remain slightly shoreward of the visual bands. The [regression](../tests/reservoir.test.cjs) allows for that uncertainty. It requires a substantially longer shelf to the west and at least 250 continuous feet of low ground on all three sections. It does not assume a reliable ordering between north and northeast. Diagonal horizontal distances would be larger than their north components by a factor of √1.25.

**Photo agreement.** [Read the water edges](../tools/shore_checks.py) from the shipped images at [34 eastings](../tests/shore-checks.json) across the local mesh. The color test identifies the longest continuous water span. Compare the bed elevation at its two ends with the daily gauge for that photo. Each row below gives mean absolute differences in vertical feet.

| Photo | North bank, old → new | South bank, old → new |
| --- | ---: | ---: |
| July 2013 | 17.07 → 1.34 | 9.01 → 0.51 |
| September 2023 | 11.23 → 1.47 | 3.34 → 0.75 |
| September 2019 | 9.34 → 1.27 | 2.76 → 1.30 |

Across 204 comparisons the mean went from **8.79 to 1.11 ft**. The largest remaining difference is 6.07 ft. Of those 204 samples, 188 are within 3 ft, up from 69. These photos also shaped the model. This measures agreement with the inputs only. Shadows, changes in water color, islands and narrow side bays can fool the edge finder. A small vertical difference on a gently sloping bank can still mean a large horizontal shift. None of these numbers estimates depth accuracy offshore.

**Additional stations.** After fitting, we repeated the same image test at 70 more eastings. Take `range(-2807, 2840, 73)`, keep points more than 10 ft from every entry in `STATIONS` and omit the one edge beyond the north boundary of the tile. The 419 remaining readings gave a mean absolute difference of 1.20 ft, down from 8.32 ft, with 384 within 3 ft. The largest difference was 10.29 ft on a steep north bank at (1,719, −2,439) in the 2023 photo. A small offset on a steep bank can change a model depth substantially. These checks use the same source images.

### Lakewide check

The South Shore mesh covers part of the reservoir. At the same elevation, its wet area and volume must fit inside the whole-lake estimates. On a fixed surface the **increase in wet area** between any two levels also has to fit. A shallow flat that floods all at once can violate the third check while passing the first two.

Trinidad 1 held water at the Corps’ zero-storage level of 6,115 ft. Trinidad 2 lifted that trough but still put a narrow, deep depression near the story tree. The first revision using fishing contours passed the total checks, yet it added 34.19 acres from 6,181.32 to 6,185 ft. The entire lake adds only 21 acres over that interval. Removing an old distance cap that flooded the east bank, refining both banks and spreading the inundation over more elevations reduced the local increase to **18.58 acres**. The lowest local sample is now 6,128.33 ft NGVD 29. A different part of the lake may be deeper.

[The area and storage test](../tests/reservoir.test.cjs) assigns each rendered triangle its lowest vertex over the whole triangle. This overestimates both wet area and volume. The sum includes the detailed mesh and all outer edge fans. The repository checks 22 levels. We also compared the same bounds with all 7,501 rows from 6,115 to 6,190 ft at 0.01 ft increments. Neither bound exceeded the Corps estimate.

| Elevation, ft NGVD 29 | Local upper bound, acres | Whole lake, acres | Local upper bound, acre-ft | Whole lake, acre-ft |
| ---: | ---: | ---: | ---: | ---: |
| 6,115 | 0 | 0 | 0 | 0 |
| 6,130 | 3.33 | 97 | 2.54 | 787 |
| 6,177.53 | 290.67 | 642 | 7,666.59 | 16,617 |
| 6,181.32 | 311.95 | 686 | 8,808.93 | 19,142 |
| 6,190 | 389.24 | 786 | 11,801.30 | 25,446 |

To compare gains, clip each triangle to the water plane before subtracting areas. The test uses every whole foot plus the three photo levels, Reset and the dated preview, giving 80 intervals. The Corps reports area to whole acres. Adjacent hundredths can show identical rounded values. At Reset the 654,484 clipped triangles yield about 286.68 acres and 7,518.78 acre-ft. These constraints guided calibration. They cannot tell us where any given depth occurs. To verify individual depths, obtain independent dated soundings with location, water level, datum, coverage and uncertainty.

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

To repeat the automatic edge readings, use Python 3 with Pillow and WebP support in the same shell.

```sh
python3 tools/shore_checks.py > "$out/shore-checks.json"
cmp tests/shore-checks.json "$out/shore-checks.json"
```

| Tile | X, Z of first sample | Columns × rows | Interval | FNV-1a of raw data |
| --- | --- | --- | --- | --- |
| `src/grid.js` | −540, −1180 | 221 × 305 | 5 ft | `2a770d67` |
| `src/basin.js` | −2840, −3140 | 286 × 222 | 20 ft | `81a8789e` |

Raw payloads use the same integer convention as land, without deflation. Detail SHA-256 `8e3ff01d7b0bfee7fae2f7b3d9a5410535b09a661b3c5d1cb5ce288c2ba780da`. Basin SHA-256 `270cdd6047b2f39bced51ff711624c3963bf5ee18807bc6649a0e44c0f952402`. The runtime checks lengths and FNV for accidental damage. The tests compare independent SHA-256 values. The detailed surface uses triangles at 2.5 ft intervals. Coarse cells meet the detailed boundary at column 115, row 98 and connect to every fine edge vertex. A finer display mesh adds no observational accuracy.

## Fixed landmarks and changing shore

[Geography](../src/geography.js) keeps the lake pin (0, 0), point (105, −86), trailhead symbol (276, 1060) and the illustrated objects fixed. The water’s edge follows the first dry crossing of an offshore-to-land probe. The trailhead icon approximates the COTREX listing, not a surveyed building. The road, vehicles and people are illustrative. Water covers the modeled pin at 6,177.98 ft and the gravel tip at 6,178.276 ft. Those thresholds control artwork and dialogue only.

## December shoreline

The [USACE comparison](SOURCES.md#water-and-altitude) uses a preliminary value at 18:30 UTC, 25 December 2026. The screenshot cannot be assigned that level. Try the dated button and both extremes. These control points allow the rendering to be tested after regeneration.

| Level, ft NGVD 29 | Water’s edge X, Z in local ft | Deepest point along example swim | Point exposed |
| --- | --- | --- | --- |
| 6,170 | −87.79, −195.30 | 20.35 ft | Yes |
| 6,177.53 · Reset | −72.40, 25.63 | 27.88 ft | Yes |
| 6,181.32 · 25 Dec | −42.04, 81.03 | 31.67 ft | No |
| 6,190 | 215.54, 169.21 | 40.35 ft | No |

The full Plan and Review use the recreation pool regardless of the sender’s local preview. Water changes clear existing measurement points. The atlas waits for both tiles. A missing or damaged tile must leave the written plan available.

## Display geometry

[Site](../src/site.js) starts the example pair at (−158, 53.53, −285) at Reset, 4 ft below the surface. A curved leg leads past the rock garden (−90, −590), then a tilted 19.5 ft radius circuit around the tree (38, −988) from normalized time 0.36 to 0.64. The pair retraces the leg. Higher water moves the shallow section toward the shore. At low water the approach bends farther offshore to keep the return stop clear of the bottom. The return passes 15 ft near 0.873808 at Reset. The story compresses a three-minute pause by a factor of 30. The planning worksheet has its own inputs and timing.

The [tree](../src/snag.js) is rooted in the illustrated bed. Its highest branch lies about 20.27 ft below the example recreation pool. The [shelf](../src/ledges.js) and walleye are near (71, −756) and (69, −768). The bed at that shelf control is Y = 35.847 ft. At the 6,190 ft example it displays about 34.2 ft or 10.4 m deep. These are regression controls, never dive targets.

## Environmental illustration

[Seasonal samples](../src/conditions.js) use seven values from 5 through 65 ft. Interpolate between samples and hold the ends. The mixed winter example is 39°F. Auto uses the invitation month or local month. Water and light previews, vehicle placement, visibility and the distant skyline do not predict real conditions. See the [shore review](engineering/VERIFICATION.md#shore-review) and [open field work](engineering/ROADMAP.md#open-work).
