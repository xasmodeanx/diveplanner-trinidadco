# Trinidad Lake · Verification and validation

- **Scope** Trinidad 4 · Individual checks, observed subsets, participant tasks and unresolved evidence.
- **Status** current
- **Basis** [prior verification](../HISTORY.md#docs-verification) and [the register](REQUIREMENTS.md).
- **Format** 1

## Verification matrix

| ID | Scenario and origin | Verification cases | Responsible component | Evidence |
| --- | --- | --- | --- | --- |
| JB-004 | S4/S5 · Plan 4 | JB-T-004, X08, Auto-B118, Y07, CO-S3, CO-S4 | Planner and presenter | JB-R-004 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) · [retest](#correction-replay) |
| JB-005 | S1/S4 · Design 355 | JB-T-005, X08, Y05, CO-N17 | Outing | JB-R-005 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [retest](#correction-replay) |
| JB-006 | S2 · Design 356 | JB-T-006 | Guide | JB-R-006 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-007 | S2 · Design 357 | JB-T-007 | Guide | JB-R-007 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-008 | S2/S5 · Design 358 | JB-T-008 | Tour | JB-R-008 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-009 | S3 · Design 359 | JB-T-009 | Tour | JB-R-009 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-010 | S3 · Design 360 | JB-T-010 | Scene | JB-R-010 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-011 | S3 · Design 361 | JB-T-011 | Editor | JB-R-011 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-012 | S4 · Design 362 | JB-T-012, X04, Y02, Y04, CO-N19, CO-N32, CO-C7, CO-C8 | Editor | JB-R-012 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [retest](#correction-replay) |
| JB-013 | S4 · Design 363 | JB-T-013, CO-N20 | Editor | JB-R-013 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-014 | S4/S5 · Plan 4 | JB-T-014 | Planner and presenter | JB-R-014 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-015 | S5 · Design 365 | JB-T-015 | Brief | JB-R-015 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-017 | S6 · Design 367 · [D9](ARCHITECTURE.md#decisions) | JB-T-017, CO-N24, CO-N52, CO-O1, CO-O2, CO-T3, CO-T4 | Editor, [guide and entry](../../src/app.js) | JB-R-017 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [recovery](../../tests/qa-browser/shore.cjs) |
| JB-018 | S6 · Design 368 | JB-T-018 | Outing | JB-R-018 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-019 | S2 · Design 369 | JB-T-019 | Guide | JB-R-019 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-020 | S2/S6 · Design 370 | JB-T-020 | Guide | JB-R-020 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-021 | S7 · Design 371 | JB-T-021, CO-N21, CO-N23, CO-N109, CO-N131, CO-L04, CO-L17, CO-L18, CO-L19, CO-L20, CO-P1, CO-P2 | [Local](../../tools/extract_grid.py) and [lake](../../tools/lake_extent.py) generators, [bed reader](../../src/terrain.js) and [controls](../TERRAIN.md#profile-and-shoreline-checks) | JB-R-021 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-022 | S7 · Design 372 | JB-T-022 | Review | JB-R-022 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-023 | S7 · Design 373 | JB-T-023 | Review | JB-R-023 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-024 | S4/S6 · Design 374 | JB-T-024 | Editor | JB-R-024 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-025 | S3/S7 · Design 375 | JB-T-025, CO-N21, CO-N23, CO-N108, CO-N109, CO-N113, CO-N114, CO-S1, CO-S2, CO-L17, CO-L18, CO-L19, CO-L20, CO-S6, CO-P4 | [Builder](../../tools/extract_grid.py), [bed reader](../../src/terrain.js) and [controls](../TERRAIN.md#profile-and-shoreline-checks) | JB-R-025 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-026 | S3 · Design 376 | JB-T-026 | Guide | JB-R-026 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-027 | S1/S4 · Design 377 | JB-T-027, X05, X06, X07, Y05 | Outing | JB-R-027 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [retest](#correction-replay) |
| JB-028 | S4/S5 · Plan 4 | JB-T-028 | Planner and presenter | JB-R-028 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-030 | S3 · Design 380 | JB-T-030, CO-N25, CO-N26, CO-N109, CO-N111, CO-N113, CO-S1 | Site | JB-R-030 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-031 | S3 · Design 381 | JB-T-031 | Scene | JB-R-031 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-032 | S3 · Design 382 | JB-T-032, CO-N27, CO-N28, CO-N110, CO-N111, CO-N112, CO-N114, CO-O3, CO-S1 | Scene | JB-R-032 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-033 | S3 · Design 383 | JB-T-033, CO-N27, CO-N28, CO-N34, CO-O3, CO-O8 | Scene | JB-R-033 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-036 | S2 · Design 384 | JB-T-036, CO-N33, CO-O4, CO-O6, CO-O7 | Guide | JB-R-036 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-037 | S2 · Design 385 | JB-T-037, CO-O5 | Guide | JB-R-037 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-039 | S2 · Design 387 | JB-T-039 | Guide | JB-R-039 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-040 | S1 · Design 388 | JB-T-040 | Guide | JB-R-040 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-041 | S2/S6 · Design 389 | JB-T-041 | Guide | JB-R-041 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-042 | S1 · Design 390 | JB-T-042 | Outing · [annotation](../../src/app.js) | JB-R-042 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-043 | S2 · Design 391 | JB-T-043, CO-O20, CO-O23, CO-O24 | Guide | JB-R-043 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-153<br>From JB-044 | S2/S3 · Design 392 · split from JB-044 | JB-T-153, CO-O21, CO-O22 | Scene | JB-R-153 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-154<br>From JB-044 | S3 · Explore review | JB-T-154 | Scene | JB-R-154 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-045 | S2 · Design 395 | JB-T-045 | Guide | JB-R-045 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-046 | S2 · Design 394 | JB-T-046, CO-N38, CO-O9, CO-O10, CO-O11, CO-O12, CO-O13 | Guide | JB-R-046 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-047 | S4 · Design 393 | JB-T-047 | Editor | JB-R-047 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-051 | S4/S5 · Plan 4 | JB-T-051 | Planner and presenter | JB-R-051 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-147<br>From JB-052 | S8 · split from JB-052 · Design 489 | JB-T-147, X15 | Staging | JB-R-147 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-053 | S8 · Design 493 · [D9](ARCHITECTURE.md#decisions) | JB-T-053, CO-N133, CO-T2 | Staging and [entry](../../src/app.js) | JB-R-053 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [interrupted update](../../tests/qa-browser/shore.cjs) |
| JB-054 | S1/S6 · Design 508 · [D9](ARCHITECTURE.md#decisions) | JB-T-054, Auto-N26, CO-N132, CO-S5, CO-T5, CO-T6, CO-P8, CO-P9 | [Entry](../../src/app.js), Pro composer and [outing](../../src/outing.js) | JB-R-054 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/domain.test.cjs) · [retry](../../tests/qa-browser/shore.cjs) |
| JB-055 | S1 · Design 509 | JB-T-055, CO-L11, CO-P8, CO-P9 | Outing decoder and arrival | JB-R-055 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-056 | S1/S4 · Design 510 | JB-T-056, X05, X06, X07, Y05, CO-C5, CO-C6 | Session, Pro preview · [annotation](../../src/app.js) | JB-R-056 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) · [retest](#correction-replay) |
| JB-057 | S1 · Design 511 | JB-T-057 | Plan, Briefing and codes · [annotation](../../src/app.js) | JB-R-057 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-058 | S2 · Design 512 | JB-T-058 | [Pixel animation](../../src/pixels.js) · [annotation](../../src/pixels.js) | JB-R-058 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-059 | S2 · Design 513 | JB-T-059, CO-O35, CO-S1, CO-S2, CO-L06 | Explore, field guide, scene and ruler · [annotation](../../src/app.js) | JB-R-059 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-060 | S2 · Plan 1 | JB-T-060, Auto-B89, Auto-B90, Auto-B91, CO-S3, CO-S4, CO-T2, CO-T3, CO-T4, CO-S6 | Guest Plan and atlas · [annotation](../../src/guide.js) | JB-R-060 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-061 | S4 · Design 269 | JB-T-061 | Pro planner · [annotation](../../src/planner.js) | JB-R-061 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-062 | S4 · Design 270 | JB-T-062, X01, X02, X19, X17, Y01, CO-C1, CO-C2 | Pro planner · [annotation](../../src/planner.js) | JB-R-062 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) · [retest](#correction-replay) |
| JB-063 | S4/S5 · Plan 4 | JB-T-063 | Planner and presenter | JB-R-063 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-064 | S4 · Plan 3 | JB-T-064, Auto-B114, CO-T1 | Guest guide, shell and session | JB-R-064 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-065 | S4/S5 · Plan 4 | JB-T-065 | Planner and presenter · [annotation](../../style.css) | JB-R-065 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-067 | S3 · Adventure | JB-T-067, Auto-N33, Auto-N34, CO-O39 | Adventure · [annotation](../../src/site.js) | JB-R-067 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/domain.test.cjs) |
| JB-068 | S4 · Design 241 | JB-T-068, Auto-N42, Auto-N54, CO-N131, CO-O40 | Profile and replay · [annotation](../../src/gas.js) | JB-R-068 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/multilevel-profile.test.cjs) |
| JB-069 | S4 · Design 242 | JB-T-069, Auto-N43, Auto-N44, CO-O40 | Profile and replay · [annotation](../../src/comparison.js) | JB-R-069 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/gas-comparison.test.cjs) |
| JB-070 | S4 · Design 243 | JB-T-070 | Pro planner | JB-R-070 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-071 | S4 · Design 224 | JB-T-071, Auto-N52, Auto-N53, Auto-N54, Auto-N55, Auto-N57 | Profile and replay · [annotation](../../src/gas.js) | JB-R-071 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/multilevel-profile.test.cjs) |
| JB-072 | S4 · Design 225 | JB-T-072 | Profile and replay · [annotation](../../src/app.js) | JB-R-072 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-074 | S4 · Design 227 | JB-T-074, Auto-N56, Auto-N57 | Profile and replay · [annotation](../../tools/pressure.cjs) | JB-R-074 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/multilevel-profile.test.cjs) |
| JB-075 | S4 · Design 208 | JB-T-075, Auto-N75, Auto-N76, Auto-N77 | Profile and replay · [annotation](../../src/profile.js) | JB-R-075 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/surface-consumption.test.cjs) |
| JB-076 | S4 · Design 209 | JB-T-076, Auto-N78, Auto-N79 | Profile and replay · [annotation](../../src/app.js) | JB-R-076 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/surface-consumption.test.cjs) |
| JB-077 | S4 · Design 210 | JB-T-077 | Profile and replay | JB-R-077 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-078 | S4 · Design 190 | JB-T-078, Auto-N13, Auto-N14, CO-R1, CO-P3 | Profile and replay · [annotation](../../src/cove.js) | JB-R-078 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/cove-profile.test.cjs) |
| JB-079 | S4 · Design 191 | JB-T-079, Auto-N15, CO-N134, CO-R1, CO-P3, CO-P7 | Profile and replay · [annotation](../../src/replay.js) | JB-R-079 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/cove-profile.test.cjs) |
| JB-080 | S4 · Design 192 | JB-T-080, Auto-N16, CO-R2 | Profile and replay · [annotation](../../src/replay.js) | JB-R-080 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/cove-profile.test.cjs) |
| JB-141<br>From JB-081 | S7 · split from JB-081 · Design 166 | JB-T-141 | Research and comparison | JB-R-141 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-142<br>From JB-082 | S7 · split from JB-082 · Design 167 | JB-T-142 | Research and comparison | JB-R-142 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-083 | S7 · Design 168 | JB-T-083, Auto-N65 | Research and comparison · [annotation](../../tools/lab.cjs) | JB-R-083 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/repetitive-dives.test.cjs) |
| JB-084 | S7 · Design 150 | JB-T-084, Auto-N60, Auto-N61, Auto-N62, Auto-N64 | Research and comparison · [annotation](../../tools/compare.cjs) | JB-R-084 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/nitrogen-integration.test.cjs) |
| JB-085 | S7 · Design 151 | JB-T-085, Auto-N63 | Research and comparison · [annotation](../../tools/compare.cjs) | JB-R-085 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/nitrogen-integration.test.cjs) |
| JB-151<br>From JB-086 | S7/S8 · Design 152 · split from JB-086 | JB-T-151, X15 | Comparison | JB-R-151 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-152<br>From JB-086 | S4/S7/S8 · Design 152 · split from JB-086 | JB-T-152 | Comparison and session | JB-R-152 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-087 | S7 · Design 136 | JB-T-087, Auto-N48 | Research and comparison · [annotation](../../tools/snapshots.cjs) | JB-R-087 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/log-snapshots.test.cjs) |
| JB-088 | S7 · Design 137 | JB-T-088, Auto-N49, Auto-N50 | Research and comparison | JB-R-088 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/log-snapshots.test.cjs) |
| JB-089 | S7 · Design 138 | JB-T-089, Auto-N51 | Research and comparison | JB-R-089 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/log-snapshots.test.cjs) |
| JB-090 | S7 · Design 120 | JB-T-090, Auto-N8 | Research and comparison · [annotation](../../src/nitrogen.js) | JB-R-090 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/compartment-comparison.test.cjs) |
| JB-091 | S7 · Design 121 | JB-T-091, Auto-N9, Auto-N11, Auto-N12 | Research and comparison | JB-R-091 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/compartment-comparison.test.cjs) |
| JB-092 | S7 · Design 122 | JB-T-092, Auto-N10 | Research and comparison | JB-R-092 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/compartment-comparison.test.cjs) |
| JB-093 | S7 · Design 107 | JB-T-093, Auto-N66, Auto-N67 | Research and comparison · [annotation](../../tools/compare.cjs) | JB-R-093 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/sample-clock.test.cjs) |
| JB-094 | S7 · Design 108 | JB-T-094, Auto-N68 | Research and comparison | JB-R-094 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/sample-clock.test.cjs) |
| JB-095 | S7 · Design 91 | JB-T-095, Auto-N69 | Research and comparison · [annotation](../../tools/smoothing.cjs) | JB-R-095 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/smoothing.test.cjs) |
| JB-096 | S7 · Design 92 | JB-T-096, Auto-N70 | Research and comparison · [annotation](../../tools/smoothing.cjs) | JB-R-096 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/smoothing.test.cjs) |
| JB-097 | S7 · Design 93 | JB-T-097, Auto-N71 | Research and comparison · [annotation](../../tools/smoothing.cjs) | JB-R-097 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/smoothing.test.cjs) |
| JB-098 | S7 · Design 79 | JB-T-098, Auto-N1 | Research and comparison · [annotation](../../tools/compare.cjs) | JB-R-098 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/ascent-projection.test.cjs) |
| JB-099 | S7 · Design 80 | JB-T-099, Auto-N2 | Research and comparison | JB-R-099 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/ascent-projection.test.cjs) |
| JB-100 | S7 · Design 81 | JB-T-100, Auto-N3 | Research and comparison | JB-R-100 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/ascent-projection.test.cjs) |
| JB-101 | S7 · Design 65 | JB-T-101, Auto-N45 | Research and comparison · [annotation](../../tools/compare.cjs) | JB-R-101 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/gradient-comparison.test.cjs) |
| JB-102 | S7 · Design 66 | JB-T-102, Auto-N46 | Research and comparison | JB-R-102 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/gradient-comparison.test.cjs) |
| JB-103 | S7 · Design 67 | JB-T-103, Auto-N47 | Research and comparison | JB-R-103 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/gradient-comparison.test.cjs) |
| JB-143<br>From JB-104 | S7 · split from JB-104 · Design 55 | JB-T-143 | Research and comparison | JB-R-143 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-105 | S7 · Design 56 | JB-T-105, Auto-N38 | Research and comparison · [annotation](../../tools/engines.cjs) | JB-R-105 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/engine-reference.test.cjs) |
| JB-146<br>From JB-106 | S7 · split from JB-106 · Design 57 | JB-T-146 | Research and comparison | JB-R-146 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-107 | S4 · Design 47 | JB-T-107, Auto-N80, Auto-N86 | Profile and replay · [annotation](../../src/replay.js) | JB-R-107 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/workshop.test.cjs) |
| JB-108 | S4 · Design 41 | JB-T-108, Auto-N81, CO-N134 | Profile and replay · [annotation](../../src/legs.js) | JB-R-108 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/workshop.test.cjs) |
| JB-109 | S4/S7 · Design 35 | JB-T-109, X09, Auto-N82, Auto-N83 | Profile and replay · [annotation](../../src/nitrogen.js) | JB-R-109 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/workshop.test.cjs) |
| JB-110 | S1/S4 · Design 29 | JB-T-110, X03, Auto-N84, Y03, CO-N78, CO-N133, CO-T5, CO-T6 | Planner and outing · [annotation](../../src/app.js) | JB-R-110 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/workshop.test.cjs) · [retest](#correction-replay) |
| JB-111 | S4/S5 · Plan 4 | JB-T-111 | Planner and presenter · [annotation](../../src/presenter.js) | JB-R-111 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-112 | S2/S4 · Plan 2 | JB-T-112, X03, X04, Auto-N36, Auto-B112, Auto-B113, Y03, Y04, CO-N76, CO-N77, CO-N78, CO-C4, CO-C7, CO-C8 | Outing and guest Plan · [annotation](../../src/outing.js) | JB-R-112 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/domain.test.cjs) · [retest](#correction-replay) |
| JB-113 | S4 · Design 9 · reuse | JB-T-113, Auto-N85 | Profile and replay · [annotation](../../src/itinerary.js) | JB-R-113 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/workshop.test.cjs) |
| JB-114 | S4 · Design 10 | JB-T-114, Auto-N87 | Profile and replay · [annotation](../../src/estimates.js) | JB-R-114 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/workshop.test.cjs) |
| JB-115 | S4 · Design 11 | JB-T-115, Auto-N88 | Profile and replay · [annotation](../../src/estimates.js) | JB-R-115 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/workshop.test.cjs) |
| JB-116 | S3 · Design 533 | JB-T-116, Auto-N58, CO-O41, CO-S2 | Scene and map · [annotation](../../src/app.js) | JB-R-116 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/navigation.test.cjs) |
| JB-117 | S4 · Design 534 | JB-T-117, CO-O41, CO-O42, CO-S2 | Pro planner | JB-R-117 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-119 | S3 · Design 536 | JB-T-119, CO-O42 | Scene and map · [annotation](../../src/app.js) | JB-R-119 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-120 | S4/S5 · Plan 4 | JB-T-120 | Planner and presenter | JB-R-120 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-121 | S6 · Plan 2 | JB-T-121, Auto-B109 | Guest Plan | JB-R-121 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-124 | S7/S8 · RC1 index | JB-T-124, X15 | Staging · [annotation](../../tools/stage.py) | JB-R-124 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-G1 | S2 · Adventure 21 | JB-T-G1, CO-O15, CO-P6 | Guest guide | JB-R-G1 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-144<br>From JB-G2 | S2 · split from JB-G2 · Adventure 22 | JB-T-144, CO-N108, CO-N112, CO-N113, CO-N118, CO-S1, CO-T7, CO-T8 | Guest guide | JB-R-144 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-G3 | S2 · Adventure 23 | JB-T-G3, Auto-N20, CO-O15, CO-O19 | Guest guide | JB-R-G3 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/domain.test.cjs) |
| JB-145<br>From JB-G4 | S1/S4 · split from JB-G4 · Adventure 24 | JB-T-145 | Outing and session | JB-R-145 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-G5 | S2/S4 · Adventure 25 | JB-T-G5 | Planner and guide | JB-R-G5 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-G6 | S8 · Adventure 26 | JB-T-G6 | Staging | JB-R-G6 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-G7 | S2 · Adventure 38 | JB-T-G7, Auto-N21 | Guest guide | JB-R-G7 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/domain.test.cjs) |
| JB-G8 | S1/S3 · Adventure 39 | JB-T-G8 | Guest guide | JB-R-G8 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-149<br>From JB-G9 | S2/S3 · Adventure 40 · split from JB-G9 | JB-T-149, CO-O15, CO-O20, CO-O21, CO-O22 | Adventure | JB-R-149 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-150<br>From JB-G9 | S2 · Adventure 40 · split from JB-G9 | JB-T-150, CO-O16, CO-O17 | Sound | JB-R-150 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-G10 | S2 · Adventure 41 | JB-T-G10, Auto-N22, CO-O25 | Guest guide | JB-R-G10 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/domain.test.cjs) |
| JB-G11 | S2 · Adventure 42 | JB-T-G11, Auto-N23, Auto-N24, CO-O26, CO-O27, CO-O28 | Guest guide | JB-R-G11 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/domain.test.cjs) |
| JB-148<br>From JB-G12 | S4/S5 · Plan 4 | JB-T-148 | Planner and presenter | JB-R-148 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-G14 | S1/S4 · Design 501 | JB-T-G14 | Outing and session | JB-R-G14 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-155<br>From JB-G15 | S3 · Design 502 · split from JB-G15 | JB-T-155, CO-N115, CO-N116, CO-N117 | Free swim | JB-R-155 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-156<br>From JB-G15 | S3 · Design 502 · split from JB-G15 | JB-T-156 | Scene and map | JB-R-156 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-157<br>From JB-G15 | S3 · Design 502 · split from JB-G15 | JB-T-157 | Scene and map | JB-R-157 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-L1 | S2 · Design 288 | JB-T-L1, Auto-N27, Auto-N29, CO-O30, CO-O33 | Guest guide · [annotation](../../src/conditions.js) | JB-R-L1 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/domain.test.cjs) |
| JB-L2 | S2 · Design 289 | JB-T-L2, Auto-N28, CO-O31, CO-O32 | Guest guide · [annotation](../../src/habitat.js) | JB-R-L2 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/domain.test.cjs) |
| JB-L3 | S2 · Design 290 | JB-T-L3, CO-O18, CO-O31 | Guest guide · [annotation](../../src/pixels.js) | JB-R-L3 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-L4 | S2 · Design 291 | JB-T-L4 | Guest guide | JB-R-L4 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-L5 | S1/S6 · Design 469 | JB-T-L5, Auto-N30 | Outing | JB-R-L5 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/domain.test.cjs) |
| JB-L6 | S2 · Design 471 | JB-T-L6, Auto-N31, CO-S1 | Guest guide | JB-R-L6 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/domain.test.cjs) |
| JB-L7 | S2 · Design 473 | JB-T-L7, Auto-N32, CO-O34 | Guest guide | JB-R-L7 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/domain.test.cjs) |
| JB-B6-1 | S1 · Design 303 | JB-T-B6-1 | Outing · [annotation](../../src/guide.js) | JB-R-B6-1 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-B6-2 | S1 · Design 304 | JB-T-B6-2, X10, Auto-N74 | Outing · [annotation](../../src/outing.js) | JB-R-B6-2 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/station-pressure.test.cjs) |
| JB-B6-4 | S3 · Design 306 | JB-T-B6-4 | Scene and map · [annotation](../../src/world.js) | JB-R-B6-4 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-B6-5 | S7 · Design 307 | JB-T-B6-5, Auto-N44, Auto-N72, Auto-N73 | Research and comparison · [annotation](../../tools/pressure.cjs) | JB-R-B6-5 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/gas-comparison.test.cjs) |
| JB-125 | S1/S2 · JB-C1 · extends JB-057 | JB-T-125 | Entry and Plan | JB-R-125 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-126 | S1 · JB-C2 · extends JB-054 | JB-T-126, Y05, CO-S3, CO-S4, CO-C5, CO-C6 | Outing and session | JB-R-126 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [retest](#correction-replay) |
| JB-127 | S4/S5 · Plan 4 | JB-T-127 | Planner and presenter | JB-R-127 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-128 | S4/S5 · Plan 4 | JB-T-128 | Planner and presenter | JB-R-128 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-129 | S4/S5 · Plan 4 | JB-T-129 | Planner and presenter | JB-R-129 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-130 | S2/S5 · JB-C4 · from JB-G5 | JB-T-130 | Adventure and Plan | JB-R-130 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-131 | S4/S5 · Plan 4 | JB-T-131 | Planner and presenter | JB-R-131 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-132 | S1/S2 · JB-C2 · extends JB-042 and JB-B6-2 | JB-T-132, X10 | Outing and guide | JB-R-132 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-133<br>From JB-081 | S7 · split from JB-081 | JB-T-133 | Numerical model | JB-R-133 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-134<br>From JB-082 | S7 · split from JB-082 | JB-T-134 | Numerical model | JB-R-134 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-135<br>From JB-104 | S7/S8 · split from JB-104 | JB-T-135 | Comparison and packaging | JB-R-135 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-136<br>From JB-G2 | S2 · Plan 2 | JB-T-136, Auto-B108, CO-N130, CO-T1 | Guest guide | JB-R-136 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-137<br>From JB-G4 | S2/S5 · Plan 2 | JB-T-137, Auto-N37, Auto-B109, Auto-B110 | Outing and shell · [annotation](../../src/app.js) | JB-R-137 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/domain.test.cjs) |
| JB-138<br>From JB-106 | S7/S8 · split from JB-106 | JB-T-138 | Packaging | JB-R-138 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-139<br>From JB-052 | S8 · split from JB-052 | JB-T-139 | Staging | JB-R-139 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-158 | S2/S3 · Explore review | JB-T-158, Auto-B92 | Guest experience · [annotation](../../style.css) | JB-R-158 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-159 | S2/S3 · Explore review | JB-T-159, CO-L05 | Guest experience · [annotation](../../src/app.js) | JB-R-159 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-160 | S2/S3 · Explore review | JB-T-160, Y09 | Guest experience | JB-R-160 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [retest](#correction-replay) |
| JB-161 | S2/S3 · Explore review | JB-T-161 | Guest experience · [annotation](../../src/app.js) | JB-R-161 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-162 | S2/S3 · Plan 3 | JB-T-162 | Adventure and lens · [annotation](../../style.css) | JB-R-162 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-163 | S2/S3 · Explore review | JB-T-163, Auto-B93, CO-N116, CO-N117 | Guest experience · [annotation](../../src/lens.js) | JB-R-163 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-164 | S2/S3 · Explore review | JB-T-164, Auto-B93 | Guest experience | JB-R-164 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-165 | S2/S3 · Explore review | JB-T-165, Auto-B97 | Guest experience · [annotation](../../src/scene.js) | JB-R-165 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-166 | S2/S3 · Explore review | JB-T-166, X14, Auto-N39, Auto-B94, Auto-B95, Auto-B96, CO-O41 | Guest experience · [annotation](../../src/instrument.js) | JB-R-166 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/free-swim.test.cjs) |
| JB-167 | S2/S3 · Explore review | JB-T-167, X14, Auto-N40, Auto-N41 | Guest experience | JB-R-167 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/free-swim.test.cjs) |
| JB-168 | S2/S3 · Explore review | JB-T-168, X14, Auto-N40, Auto-N41 | Guest experience | JB-R-168 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/free-swim.test.cjs) |
| JB-169 | S2/S3 · Explore review | JB-T-169, X14, Auto-N40 | Guest experience | JB-R-169 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/free-swim.test.cjs) |
| JB-170 | S2/S3 · Explore review | JB-T-170, Auto-B92 | Guest experience | JB-R-170 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-171 | S2/S3 · Phone review | JB-T-171, Auto-B98 | Guest experience · [annotation](../../src/app.js) | JB-R-171 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-172 | S2/S3 · Phone review | JB-T-172, Auto-N18, Auto-B99 | Scene · [annotation](../../src/lake.js) | JB-R-172 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/domain.test.cjs) |
| JB-173 | S2 · Phone review | JB-T-173, Auto-B100 | Guest experience · [annotation](../../src/app.js) | JB-R-173 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-174 | S3 · Phone review | JB-T-174, Auto-B101 | Scene and map · [annotation](../../src/app.js) | JB-R-174 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-175 | S3 · Phone review | JB-T-175, Auto-N35 | Guest guide · [annotation](../../src/app.js) | JB-R-175 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/domain.test.cjs) |
| JB-176 | S3 · Phone review | JB-T-176 | Guest guide · [annotation](../../src/app.js) | JB-R-176 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-177 | S2/S3 · Phone review | JB-T-177 | Guest guide | JB-R-177 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-178 | S2/S3 · Phone review | JB-T-178, Auto-B102 | Guest guide · [annotation](../../src/app.js) | JB-R-178 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-179 | S2/S3 · Phone review | JB-T-179, Auto-B103 | Guest guide · [annotation](../../src/app.js) | JB-R-179 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-180 | S2/S3 · Phone review | JB-T-180, CO-O5 | Guest guide · [annotation](../../src/field.js) | JB-R-180 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-181 | S2/S3 · Phone review | JB-T-181, CO-N38, CO-N118, CO-O9, CO-O10, CO-O11, CO-O12, CO-O13, CO-T7, CO-T8 | Guest guide · [annotation](../../src/scene.js) | JB-R-181 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-182 | S2/S3 · Phone review | JB-T-182 | Guest guide · [annotation](../../src/field.js) | JB-R-182 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-183 | S2 · Explore 5 | JB-T-183, Auto-B104 | index.html and style.css · [annotation](../../src/preferences.js) | JB-R-183 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-184 | S2/S3 · Plan 3 | JB-T-184, Auto-B104, Auto-B110, Auto-B116 | Preferences and style · [annotation](../../style.css) | JB-R-184 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-185 | S3 · Explore 5 | JB-T-185, X11, Y09, CO-O57 | lens, lake and tree · [annotation](../../src/lens.js) | JB-R-185 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) · [retest](#correction-replay) |
| JB-186 | S2/S3 · Explore 5 | JB-T-186, Auto-B105 | preferences, atlas, guide and app | JB-R-186 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-187 | S4/S5 · Plan 4 | JB-T-187, X08, X12, Auto-N19, Auto-N25, Auto-B106, Auto-B107, Y07, CO-O58 | Planner and presenter · [annotation](../../src/session.js) | JB-R-187 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/domain.test.cjs) · [retest](#correction-replay) |
| JB-188 | S1/S6/S8 · Explore 5 · [D9](ARCHITECTURE.md#decisions) | JB-T-188, Auto-N17, Auto-N26, Auto-N59, Y10, CO-N132, CO-S5, CO-L11, CO-L16, CO-S6 | Outing, [entry](../../src/app.js), delivery, stage and [Adventure](../../src/adventure.js) | JB-R-188 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/navigation.test.cjs) · [retest](#correction-replay) · [delivery](#shore-review) |
| JB-189 | S2 · Plan 2 | JB-T-189, Auto-B108 | Guest guide · [annotation](../../src/guide.js) | JB-R-189 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-190 | S2/S3 · Plan 3 | JB-T-190, Auto-B110, Auto-B111, Auto-B116, CO-N130, CO-T1 | Shell · [annotation](../../src/app.js) | JB-R-190 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-191 | S2 · Plan 2 | JB-T-191, Auto-B112, Y09, CO-L11 | Guest guide | JB-R-191 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) · [retest](#correction-replay) |
| JB-192 | S4/S5 · Plan 4 | JB-T-192, Auto-B114 | Planner and presenter | JB-R-192 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-193 | S4 · Plan 3 | JB-T-193, Auto-B115 | Local reader · [annotation](../../src/buddy.js) | JB-R-193 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-194 | S4/S5 · Plan 3 | JB-T-194, Auto-N37, Auto-B115 | Outing and QR renderer · [annotation](../../src/outing.js) | JB-R-194 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/domain.test.cjs) |
| JB-195 | S2/S3 · Plan 3 | JB-T-195, Auto-B116 | Scene, lake and lens · [annotation](../../src/scene.js) | JB-R-195 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) |
| JB-196 | S4/S5 · Plan 4 | JB-T-196, Auto-B117, Y08 | Plan controller and guide · [annotation](../../src/app.js) | JB-R-196 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/qa-browser/outing.cjs) · [retest](#correction-replay) |
| JB-197 | S4/S5 · Plan 4 | JB-T-197, X10, X19, X17, Auto-N4, Auto-B119, Y01, Y06, CO-C9, CO-C10, CO-C11 | Plan controller | JB-R-197 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/clearance.test.cjs) · [retest](#correction-replay) |
| JB-198 | S4/S5 · Plan 4 | JB-T-198, X03, X13, Auto-N5, Y06 | PlanLimits · [annotation](../../src/clearance.js) | JB-R-198 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/clearance.test.cjs) · [retest](#correction-replay) |
| JB-199 | S4/S5 · Plan 4 | JB-T-199, X09, X18, Auto-N6, Y06 | PlanLimits and Exposure | JB-R-199 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/clearance.test.cjs) · [retest](#correction-replay) |
| JB-200 | S4/S5 · Plan 4 | JB-T-200, X01, X02, X19, X17, X16, Auto-N7, Y01, Y02, Y06, CO-C1, CO-C2, CO-C3 | PlanLimits and TeamPrep | JB-R-200 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [test reference](../../tests/clearance.test.cjs) · [retest](#correction-replay) |
| JB-201 | S4/S5 · Plan 4 | JB-T-201, Y08 | Presenter and Plan controller · [annotation](../../src/presenter.js) | JB-R-201 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) · [retest](#correction-replay) |
| JB-202 | S4/S5 · Plan 4 | JB-T-202 | Presenter | JB-R-202 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-203 | S4/S5 · Plan 4 | JB-T-203, Auto-B117 | Presenter | JB-R-203 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-204 | S4/S5 · Plan 4 | JB-T-204 | CoveSettings | JB-R-204 · [results](#results-and-evidence) · [prior](../HISTORY.md#docs-verification-individual-checks) |
| JB-205 | S3/S7 · [D8](ARCHITECTURE.md#decisions) | JB-T-205, CO-N110, CO-S1 | [View](../../src/geography.js), [rock](../../src/ledges.js), [control](../../src/app.js) and [scene](../../src/scene.js) | JB-R-205 · [shore review](#shore-review) · [rays](../../tests/shore.test.cjs) · [view](../../tests/qa-browser/shore.cjs) |
| JB-206 | S3/S6/S7 · JB-C5, JB-C8 · [D10–D11](ARCHITECTURE.md#decisions) | JB-T-206, CO-L01, CO-L02, CO-L03, CO-L04, CO-L05, CO-L06, CO-L07, CO-L08, CO-L09, CO-L10, CO-L11, CO-L12, CO-L13, CO-L14, CO-L15, CO-P4, CO-P5 | [Scene](../../src/scene.js), [photos](../../src/reservoir.js), [land import](../../tools/prepare_aerials.py) and [entry](../../src/app.js) | JB-R-206 · [current map](#planner-parity) · [past shorelines](#whole-lake-review) · [model](../../tests/reservoir.test.cjs) · [browser](../../tests/qa-browser/lake.cjs) |
| JB-207 | S2/S3/S4 · JB-C5, JB-C8 · [D11](ARCHITECTURE.md#decisions) | JB-T-207, CO-P1, CO-P2, CO-P3, CO-P4, CO-P5, CO-P6 | [Welcome](../../index.html), [map](../../src/scene.js), [story](../../src/adventure.js), [guide](../../src/guide.js) and [controls](../../src/app.js) | JB-R-207 · [side-by-side checks](#planner-parity) · [phone](../../tests/qa-browser/explore/QA_PLAN.md) |
| JB-001<br>Retired | S4/S5 · Plan 4 | Historical · JB-T-001 | Historical | [Previous check](../HISTORY.md#docs-verification-retired-requirements) |
| JB-016<br>Retired | S4/S5 · Plan 4 | Historical · JB-T-016 | Historical | [Previous check](../HISTORY.md#docs-verification-retired-requirements) |
| JB-029<br>Retired | S4/S5 · Plan 4 | Historical · JB-T-029 | Historical | [Previous check](../HISTORY.md#docs-verification-retired-requirements) |
| JB-038<br>Retired | S4/S5 · Plan 4 | Historical · JB-T-038 | Historical | [Previous check](../HISTORY.md#docs-verification-retired-requirements) |
| JB-049<br>Retired | S4/S5 · Plan 4 | Historical · JB-T-049 | Historical | [Previous check](../HISTORY.md#docs-verification-retired-requirements) |
| JB-066<br>Retired | S4/S5 · Plan 4 | Historical · JB-T-066 | Historical | [Previous check](../HISTORY.md#docs-verification-retired-requirements) |
| JB-G13<br>Retired | S4/S5 · Plan 4 | Historical · JB-T-G13 | Historical | [Previous check](../HISTORY.md#docs-verification-retired-requirements) |
| JB-B6-3<br>Retired | S4/S5 · Plan 4 | Historical · JB-T-B6-3 | Historical | [Previous check](../HISTORY.md#docs-verification-retired-requirements) |
| JB-140<br>Retired | S4/S5 · Plan 4 | Historical · JB-T-140 | Historical | [Previous check](../HISTORY.md#docs-verification-retired-requirements) |
| JB-003<br>Retired | Explore 4 | Historical · JB-T-003 | Historical | [Previous check](../HISTORY.md#docs-verification-retired-requirements) |
| JB-048<br>Retired | Explore 4 | Historical · JB-T-048 | Historical | [Previous check](../HISTORY.md#docs-verification-retired-requirements) |
| JB-122<br>Retired | Explore 4 | Historical · JB-T-122 | Historical | [Previous check](../HISTORY.md#docs-verification-retired-requirements) |
| JB-123<br>Retired | Explore 4 | Historical · JB-T-123 | Historical | [Previous check](../HISTORY.md#docs-verification-retired-requirements) |
| JB-118<br>Retired | S3 · RC1 | Historical · JB-T-118 | Instrument | [Previous check](../HISTORY.md#docs-verification-retired-requirements) |
| JB-002<br>Retired | S1 · Design 352 | Historical · JB-T-002 | Outing | [Previous check](../HISTORY.md#docs-verification-retired-requirements) |
| JB-050<br>Retired | S1/S6 · Design 477 | Historical · JB-T-050 | Outing | [Previous check](../HISTORY.md#docs-verification-retired-requirements) |
| JB-073<br>Retired | S8 · Design 226 | Historical · JB-T-073 | Staging | [Previous check](../HISTORY.md#docs-verification-retired-requirements) |
| JB-081<br>Retired | S7 · Design 166 | Historical · JB-T-081 | Research and comparison | [Previous check](../HISTORY.md#docs-verification-retired-requirements) |
| JB-082<br>Retired | S7 · Design 167 | Historical · JB-T-082 | Research and comparison | [Previous check](../HISTORY.md#docs-verification-retired-requirements) |
| JB-104<br>Retired | S7 · Design 55 | Historical · JB-T-104 | Research and comparison | [Previous check](../HISTORY.md#docs-verification-retired-requirements) |
| JB-G2<br>Retired | S2 · Adventure 22 | Historical · JB-T-G2 | Guest guide | [Previous check](../HISTORY.md#docs-verification-retired-requirements) |
| JB-G4<br>Retired | S1/S4 · Adventure 24 | Historical · JB-T-G4 | Outing and session | [Previous check](../HISTORY.md#docs-verification-retired-requirements) |
| JB-106<br>Retired | S7 · Design 57 | Historical · JB-T-106 | Research and comparison | [Previous check](../HISTORY.md#docs-verification-retired-requirements) |
| JB-052<br>Retired | S8 · Design 489 | Historical · JB-T-052 | Staging | [Previous check](../HISTORY.md#docs-verification-retired-requirements) |
| JB-G12<br>Retired | S5 · [Prior checks](../HISTORY.md#docs-history-verification) 168, 381 | Historical · JB-T-G12 | Guide and presenter | [Previous check](../HISTORY.md#docs-verification-retired-requirements) |
| JB-G9<br>Retired | S2 · Adventure 40 | Historical · JB-T-G9 | Guest guide | [Previous check](../HISTORY.md#docs-verification-retired-requirements) |
| JB-086<br>Retired | S7 · Design 152 | Historical · JB-T-086 | Research and comparison | [Previous check](../HISTORY.md#docs-verification-retired-requirements) |
| JB-044<br>Retired | S2 · Design 392 | Historical · JB-T-044 | Scene | [Previous check](../HISTORY.md#docs-verification-retired-requirements) |
| JB-G15<br>Retired | S3 · Design 502 | Historical · JB-T-G15 | Scene and map | [Previous check](../HISTORY.md#docs-verification-retired-requirements) |

## Verification cases

| Case | Requirement | Condition and procedure | Expected result |
| --- | --- | --- | --- |
| JB-T-004 | JB-004 | Open a new link mid-edit. Confirm the editable data survives, the new link owns the guest view and the previous proof cannot send. | A message cannot silently replace edits. |
| JB-T-005 | JB-005 | V05 Put unique markers in private and optional fields. Compare preview, link and recipient. | Only selected information goes to recipients. |
| JB-T-006 | JB-006 | V06 Find the tree and return to shore with touch and keyboard. | Look for the tree without filling in a plan. |
| JB-T-007 | JB-007 | V07 First-visitor interview. Elicit an unprompted discovery and a question. Study guest comprehension before setting a population target. | Ask what caught their eye and whether they would like to visit. |
| JB-T-008 | JB-008 | V08. Follow arrival through return. Skip a section and revisit it. Check the guest ending at the inlet in the JB-G1 browser walkthrough and the separate guide debrief under JB-128. | Follow the dive back to the inlet. The guide handles the debrief separately. |
| JB-T-009 | JB-009 | V09 Compare position and profile cursor before and after inspection. Resume advances from there. | Look around and come back to the same instant. |
| JB-T-010 | JB-010 | V10 Locate the objective, route and current point after changing clarity. | Clear the view to see the whole sample dive. |
| JB-T-011 | JB-011 | V11 Change light, clarity, camera and layers. Compare plan and briefing. | Change the view without changing the proposal. |
| JB-T-012 | JB-012 | V12 Round-trip fractional metric entries around unrelated edits. Check fixed site elevation in the editor. Exercise zero elevation separately at a numerical boundary. | Switch units and keep the amount originally entered. |
| JB-T-013 | JB-013 | V13 Try incomplete numbers, contradictory pressures, old and invalid links. Verify recovery. | Point out a bad entry instead of silently substituting another value. |
| JB-T-014 | JB-014 | Use the ordinary address. Prepare all four steps and check that no invitation is needed to start. | Start from the example and edit the plan in Pro. |
| JB-T-015 | JB-015 | V15. Read Pre-Dive and Post-Dive for a missed sighting and an early return. Distinguish intended from observed outcomes. Cancellations are communicated directly. | Say what the group plans and leave room for a different outcome. |
| JB-T-017 | JB-017 | V17. Delay or lose the renderer, edit a meeting and return to it. Separately disable scripts and inspect the static guide. | Keep preparing the outing if the scene fails to load. |
| JB-T-018 | JB-018 | V18 and JB-L5. Block requests after arrival and reopen details. Cold starts need connectivity. | Read details already open when reception drops. |
| JB-T-019 | JB-019 | Read About. Check the guest journey for repeated disclaimers and preserve specific failure feedback. | Read the disclaimer when you choose About. |
| JB-T-020 | JB-020 | V20 Operate by keyboard, enlarged text, reduced motion and physical phone in sunlight. | Complete the main tasks with motion off and without dragging. |
| JB-T-021 | JB-021 | Rebuild detail, basin and lake extent. Compare near and distant drawing ranges. Compare pin transform, dimensions, common nodes, datum, north direction, raw payload and [control points](../TERRAIN.md#december-shoreline). Trace dry land, both dated banks and the historic river separately. Compare profile shape with the fishing chart and repeat the area, change and volume checks. Capture the chart reference or record its absence. | Locate the origin and quantify each model dependency without inferring a real underwater distance. |
| JB-T-022 | JB-022 | V22 Qualified independent reviewers must set methods, exclusions, tolerances and reference examples before use. | Establish where each calculation is reliable before operational use. |
| JB-T-023 | JB-023 | V23 Check every dependency against current local, diving and training evidence. Repeat with one input missing. | Back up each operational line a guide might say with current evidence. |
| JB-T-024 | JB-024 | V24. Cancel a reset and verify the current editable plan survives. Check the exit warning where supported. | Explain possible loss before someone discards work. |
| JB-T-025 | JB-025 | Compare dry land, the exposed shore and the wet slope at Reset, Dec 25 and the endpoints. Hide shelves, compare contours and repeat a pick after exposing the bed. | Distinguish a 3DEP land sample, a photographed waterline, an estimated depth and an invented landmark. Explain why the fishing chart cannot supply exact depths here. |
| JB-T-026 | JB-026 | V26 Compare invitation, guide and editor contrast in both palettes. Check that switching leaves the view and values alone. | Choose a readable page theme separately from the light in the scene. |
| JB-T-027 | JB-027 | V27 Interleave edits, navigation, failures and retries. Decode the selection and destination. See JB-056. | Keep each share tied to the preview chosen at the time. |
| JB-T-028 | JB-028 | Pause loading, switch Tools and return. Check the same inputs. The retired notes form plays no role. | Keep unfinished work in the open tab while tools load or views change. |
| JB-T-030 | JB-030 | Check the approach road, point, trailhead and group pin against [local controls](../TERRAIN.md#fixed-landmarks-and-changing-shore). Repeat through the full slider range. | The positions are fixed. The inlet follows the surface and high water can hide vehicles. |
| JB-T-031 | JB-031 | V31 Orbit, reset by touch and keyboard, compare projected landmarks, camera image, waterline, draft and paused cursor. | Find north and return to a north-up view without losing your place. |
| JB-T-032 | JB-032 | V32 Check occupied space and scale in world feet, compare shore and rock garden with the previous preview and ask guests to locate the landmarks. Compare the five [shore angles](../../tests/qa-browser/shore/QA_PLAN.md) and normal approach views. | Pick out the approach and underwater landmarks in context. |
| JB-T-033 | JB-033 | V33 Check submerged and above-water boundaries, suppressed and enabled motion, and return to the same clear view of the sunken tree on a narrow screen. | Inspect the objective and profile in a clear, still view. |
| JB-T-036 | JB-036 | V36 Check seven subjects, five discoveries, legible alternatives, framing at two paused positions and return to the unchanged swim. | Recognize and talk about a subject when its picture or scene is missing. |
| JB-T-037 | JB-037 | V37 Check manual reading, stable titles, interruption, end and keyboard return. | Set the pace and stop the story to look around. |
| JB-T-039 | JB-039 | Check the greeting and both buddies, including missing art and keyboard operation. Settings has no hide option. | Keep Bubbles present. Read both voices in the guide. |
| JB-T-040 | JB-040 | V40 Open a dated invitation and interrupt an active story with a second invitation. Repeat without styling and during startup. | Tell the story buddies apart from the host, trip status and actual briefing. |
| JB-T-041 | JB-041 | Read Meet Wink and Bubbles with keyboard on a phone. Lose the sprite, then network, after loading. | The four captions remain readable without artwork. |
| JB-T-042 | JB-042 | V42. Compare a current scheduled invitation with an incomplete reader fixture. Read headings, details and times together. Reject a retired notice and identify the example. See JB-132. | Read the heading and details together. |
| JB-T-043 | JB-043 | V43 Check the order and visible change of both expressions, still alternative, missing art, enlarged text, manual navigation and interruption. | Enjoy the exchange at your pace, even without movement or a picture. |
| JB-T-153 | JB-153 | Follow both buddies through a kick and a turn. Ask who made each gesture and what helped tell them apart. Compare poses and equipment with JB-L3. | Recognize Bubbles and Wink as they swim. |
| JB-T-154 | JB-154 | Turn ambient motion off on the map and inspect the same pair. Restore motion from that position. Check the draft. | Turn ambient motion off to look closer. |
| JB-T-045 | JB-045 | V45 Compare shallow and deep scenes, vary the waterline, then take the separate illustration through twilight to darkness without changing the swim. | Experience the fading light, get a clear view back and recognize a memory as a memory. |
| JB-T-046 | JB-046 | V46. Follow all eight pages of Tree hunt at 320 × 568. Interrupt sound and motion, enlarge text and return to the original camera. | Complete the Tree hunt without a mandatory answer or a clipped control. |
| JB-T-047 | JB-047 | V47 Exercise supported decimals, mixed units, incomplete and invalid inputs, replacement and sharing boundaries. | Compare personal pressure entries in either unit. Keep the result private and separate from gas adequacy. |
| JB-T-051 | JB-051 | Enlarge the current private card and reach the last line and navigation controls at 320 px. | Enlarge a private cue on shore and keep the same place. |
| JB-T-147 | JB-147 | V52. Stage in an empty folder. Check nested paths and the holding notice. Add a stale file in a disposable copy and require rejection. | Recreate the exact inventory and identify stale files. Service interruptions are covered by JB-139. |
| JB-T-053 | JB-053 | Inspect About → Software and license and the title of the welcome label before and after a warm reload. Check the comparison. Mix an old document and current scripts. | The welcome identifies an example or invitation. The build matches the comparison after recovery or the site gives an explicit update notice. |
| JB-T-054 | JB-054 | V54 and JB-G14. Tap the complete link in a fresh context. Compare two independent messages. Repeat across a partial update. Check one automatic attempt at most and no fragment sent to the host. Replaces JB-002 tracking. | Reopen the original message after an update to see its own copy. |
| JB-T-055 | JB-055 | V55. Try damaged or unsupported input after an active link. Reject a retired cancellation notice under JB-188. An incomplete codec fixture may parse separately. | When a message cannot open, clearly identify the example. |
| JB-T-056 | JB-056 | V56 and V27. Delay grant, success and failure. Switch audiences, attempt a second copy and retry. | Only the original preview may offer manual selection after a failed copy. |
| JB-T-057 | JB-057 | V57. Check seven fields against 9f97cca, then open a link without identity. No example values or buddy may transfer. | Open the original example without borrowing group or personal values. |
| JB-T-058 | JB-058 | V58. Check both sides across all eight frames and the seam. Compare motion and stills in Adventure and Free Swim. | Both of Bubbles’ thigh pockets stay visible through the kick. |
| JB-T-059 | JB-059 | Open the Shore guide, visit a place or story and return to the chosen item. Repeat after a camera change and a measurement. Enter and leave an alternate view by keyboard, drag, rotate and check restored focus. | Return to the same list item after exploring and keep the subject and measurements understandable as the view changes. |
| JB-T-060 | JB-060 | Scroll through a night invitation. Change units and inspect a landmark during late loading. Check focus, reading position, selected invitation and MySSI after a second message. | Tell the meeting from optional stops and revisit the plan and codes while the map loads, without changing the invitation or losing your place. |
| JB-T-061 | JB-061 | Vary depth and duration independently. Missing bounds or invalid inputs remove the old graphic. Switching units preserves original values. Late terrain keeps the selected place. | See how the proposed limits relate to the site while editing. |
| JB-T-062 | JB-062 | Use two rates with different source cylinders. Change units, clear a rate, interrupt and return. Compare row identity after deletion on success and error. Confirm reset before discarding work. | Keep each diver’s equipment and breathing rate private and together. |
| JB-T-063 | JB-063 | Distinguish the example and the dated plan in both decks. Check trip and route. | Briefing follows the editor. |
| JB-T-064 | JB-064 | Use a US editor at High and a metric proposal. Compare Review, guest unit switches and the [copied invitation](../../tests/qa-browser/trinidad/QA_PLAN.md) in a fresh session. Check every card, included and omitted fields. | Only the reviewed snapshot can be shared. Review and recipient use the same example level. |
| JB-T-065 | JB-065 | Close and resume the same deck, then edit the plan and check the new deck starts at the beginning. | Pause and return to your place. Never apply a bookmark to a different script. |
| JB-T-067 | JB-067 | Check the fixed return, interval and units with motion on and off. Follow playback retired. | Recognize the pause on the way home. |
| JB-T-068 | JB-068 | Trace each leg and the surface result for two cylinder sizes. Both unit systems describe the same dive. Distinguish gas pressure at depth from the reading on a gauge. | Relate elapsed time, gas used and gauge pressure on one example. |
| JB-T-069 | JB-069 | Opening, changing or losing an example cannot alter a proposal, permission to share, link, guest view or rehearsal. Keep personal time limits and reserve judgments out. | Keep worked examples separate from the group proposal. |
| JB-T-070 | JB-070 | Keep the original quantities and units, identify the field and correction together, and permit conversion once corrected. | Find the entry preventing conversion on a phone, fix it and retry. |
| JB-T-071 | JB-071 | Seek in either direction. Compare repeated depths, the full stop, mix, units and the existing five-leg results. | See both divers at the same chosen moment. |
| JB-T-072 | JB-072 | Hide, reopen, change views and receive a different invitation mid-play. Check no continuing clock, lost edit or changed sharing choice. | Stop the example without disturbing private work. |
| JB-T-074 | JB-074 | Compare all 16 values before and after the air interval with independent integration. Check lab and raw trace exclusion separately. | Carry the effects of the earlier example dive into the next. |
| JB-T-075 | JB-075 | Compare equivalent units. Change cylinder, custom volume or SAC reference. Unknown or mismatched inputs need correction. | Keep the original rate, tank and starting pressure together. |
| JB-T-076 | JB-076 | Compare independent starts, duplicate names, no omissions, exact depletion and a deficit. Keep actual gas drawn separate from unmet demand. | Compare everyone at the same instant, including anyone who ran out. |
| JB-T-077 | JB-077 | Interrupt team replay, open a new invitation and remove a module. Inspect link and storage for private equipment. JB-188 supersedes the earlier JB-123 URLs. | Keep team comparisons out of shared material even when interrupted. |
| JB-T-078 | JB-078 | For each supported runtime of the fixed Pro cove example, start and finish at zero depth. Include the circuit, one three-minute stop and the final ascent once. | Count everything from leaving the surface to arriving back there in the full example. |
| JB-T-079 | JB-079 | Seek both ways through the circuit, repeated positions and stop. Compare pressure changes to independent integration. Repeat with delayed terrain. | Keep the route, depth, phase and gauges on one clock. |
| JB-T-080 | JB-080 | Compare the preview to a draft with different depth and gas. Offer only supported times. Check unchanged proposals, sharing and standalone examples. | Try just the proposed time without importing other values or editing the proposal. |
| JB-T-141 | JB-141 | Seek backwards and forwards with equivalent units and a changed future route. Compare all 16 values independently before and after the interval. | At the same instant the same history gives the same 16 values regardless of display or playback order. |
| JB-T-142 | JB-142 | Independently compute the gradient, its leader and the ceiling at the selected instant. Separately bracket the last passing and first failing hold and identify the limiting tissue. Include a case where the two leaders differ. Check immediate failure, zero, surface, cap and invalid inputs. | The tissue leading now can differ from the one that limits a projected ascent. Show which result or search boundary applies. Invalid input is covered by JB-134. |
| JB-T-083 | JB-083 | Repeat the same synthetic dives in the local lab. Compare times and settings. Inspect storage and both hosted inventories for changes. | Repeat made-up histories locally with visible times and assumptions, leaving hosted pages unchanged and keeping no personal data. |
| JB-T-084 | JB-084 | Use a known gap, an interpolated point, a cap and a mismatched pair. Confirm the first comparable difference per measure. | At each second distinguish actual pairs from gaps, limits and estimates. Find each measure’s first comparable difference. |
| JB-T-085 | JB-085 | Fix the instant. Vary station, ascent and gradient settings individually. Verify unchanged reference and restore the baseline. | Vary pressure, ascent speed and gradient factors at one instant while keeping the reference fixed. |
| JB-T-151 | JB-151 | Compare every public example with the fixed synthetic set. Pass a synthetic log path to the public command. Expect exit status 2 and empty stdout. The usage message on stderr must omit the supplied path. Replace the tracked comparison with a marked test page in a disposable copy. Require staging to reject the mismatch. Check package contents separately under JB-138. | Only invented dives appear in the public comparison. |
| JB-T-152 | JB-152 | Keep a synthetic edit and selected outing open. Use the standalone comparison, change units and reload it. Check editor contents, selected outing and storage before and after, including a separate build. | Comparing dives leaves the outing and stored work intact in every edition. |
| JB-T-087 | JB-087 | Load synthetic records with unequal intervals and known tissue order locally. Reject ambiguous units, duplicates and unsupported records. | Keep order, pressures and actual times in local data regardless of row count. Reject unclear or unsupported input. |
| JB-T-088 | JB-088 | At one timestamp compare all 16 values and ascent outcomes for all three starts. Seek ahead and verify unchanged replay. | At one instant compare all 16 pressures and ascent results from three starts, equilibrium, first stored and current. Leave later playback alone. |
| JB-T-089 | JB-089 | Hide an observation. Inspect source and time at the gap and either side. See JB-151 for public examples. | Identify time, source and missing readings. Public examples follow JB-151. |
| JB-T-090 | JB-090 | Toggle the fastest tissue and ascent exchange one at a time. Verify a matched initial state and all other settings. | Change the fastest tissue and ascent gas exchange assumptions separately, holding everything else steady. |
| JB-T-091 | JB-091 | Find the first failed whole minute independently. Compare displayed time and greatest excess at failure. Repeat without a failure. | Show when the first extra whole minute fails, separately from the display, and identify the tissue furthest over when applicable. |
| JB-T-092 | JB-092 | Leave a selected instant for the separate example. Return and compare the cursor and observation count. | Switch between a separate example and the selected synthetic instant. Keep your place and add no observation. |
| JB-T-093 | JB-093 | Between refreshes compare age, no-stop time and limiting tissue to the prior refresh and current calculation. | Show how old the previous reading is and compare its time limit and limiting tissue with the current ones. |
| JB-T-094 | JB-094 | Change cadence at a missing reading and at a cap. Compare time, settings and evidence before and after. | Change the update interval while keeping the same instant, settings, gaps and limits. |
| JB-T-095 | JB-095 | Compute the latest, simple and recent-weighted depths independently over the six readings in each phase. | Compare the latest depth with simple and recent-weighted averages of the same six readings across ten seconds on the way down, across and up. |
| JB-T-096 | JB-096 | Change projection depth only. Compare no-stop time and verify all 16 starting values, time, pressure, gas and gradient factors stay fixed. | Change only the depth used to predict remaining time. Keep time, tissues, pressure, gas and gradient factors fixed. |
| JB-T-097 | JB-097 | Pair a real reading with a gap, short window, surface and cap in turn. Require distinct labels and no invented differences. | Separate a real difference from absent data, short history, surface and limited results. |
| JB-T-098 | JB-098 | Replay identical starting conditions with 9 and 10 m/min travel and instant pressure change. Compare each with an independent calculation. | Compare direct ascents at 9 and 10 m/min with applying surface pressure instantly, without gas exchange. |
| JB-T-099 | JB-099 | Change units mid-comparison and identify elapsed, ascent and additional whole minutes separately. | Tell elapsed time, travel time and extra whole minutes at depth apart in either unit system. |
| JB-T-100 | JB-100 | Compare a numeric gap to surface, capped and immediate failures. Exclude those three from subtraction. | Separate actual differences from capped, surface and immediately failing cases. |
| JB-T-101 | JB-101 | Group known higher, equal, lower and excluded pairs by phase. Check each count against the input. | Group higher, equal, lower and excluded readings by the part of the dive. |
| JB-T-102 | JB-102 | Calculate excess for each compartment at first failure. Check the grouping follows the largest excess there. | Match each comparison to the tissue furthest over its limit at the first failing minute. |
| JB-T-103 | JB-103 | Provide tied extreme differences. Check that the earliest pair and original timestamp open. | Find the first occurrence of the largest absolute gap in a group with both readings at that instant. |
| JB-T-143 | JB-143 | Reproduce the nine fixed examples byte for byte. Mutate a disposable reference and require rejection before packing. | Rebuild each example independently from the same inputs. Packaging integrity is covered by JB-135. |
| JB-T-105 | JB-105 | Match all 16 tensions, ambient and required pressures and ceiling within the recorded tolerances. Compare leader, holds, first failure and boundary categories exactly. | Compare both minute estimates, first failures, all 16 pressures, surrounding and required pressure, leading tissue and ceiling at the same instant. Separate zero, immediate failure and an unfinished search. |
| JB-T-146 | JB-146 | Switch units mid-replay and check time and example label. Inspect the staged files for private readings and the separate engine. | Switch units in place on an identified synthetic example. Package exclusions follow JB-138. |
| JB-T-107 | JB-107 | Introduce a delay, increased demand and shared supply. Check reserve, exact depletion, a small positive remainder and a deficit per tank. | Compare every tank with its reserve during a delay, higher demand or sharing. |
| JB-T-108 | JB-108 | Edit all seven durations and three depths. Seek both ways including a changed stop. Compare position, trace and gauges. | Edit seven leg times and three depths while the map, trace and gauges stay together. |
| JB-T-109 | JB-109 | Toggle the earlier identical exposure. Check depth, oxygen, actual route and direct ascent separately, including between checkpoints. | Review a changed swim alone or after an identical one with depth, oxygen and no-stop margins visible. |
| JB-T-110 | JB-110 | Apply the edit, rehearse it and open the sent link separately in both units. Compare timing and verify a previous link stays unchanged. | Apply the edit privately, rehearse it and send that timing in one link readable in either system. |
| JB-T-111 | JB-111 | Interrupt a scrolled card and reopen the same deck. Check focus and passage at the same and changed screen size. | Continue after a question. |
| JB-T-112 | JB-112 | Switch units twice before reading limits. Compare close pressures, a 45 ft conversion, supplied 13.716 m maximum, timed stop and elapsed times. Check focus and unchanged source values. | Choose units first. Keep close pressure limits distinct, equal depths consistent and elapsed times separate from depths. |
| JB-T-113 | JB-113 | Substitute synthetic positions and labels on the same seven legs. Hold durations, depths, divers, gases and station pressure fixed. Compare every clock, depth and gas result at matching instants. Check unchanged Trinidad links separately. | Redrawing a route or renaming a landmark leaves the same dive’s readings intact. |
| JB-T-114 | JB-114 | Recreate a logged freshwater interval with a known tank. Compare both rates in equivalent units. Check unchanged proposal. | Estimate a tank-specific surface pressure rate and a volume rate from one freshwater log interval without changing the proposal. |
| JB-T-115 | JB-115 | Compare suit and weight examples to the table and previous check. Decode the guest link and verify both estimates are absent. | Privately compare a first freshwater AL80 weight estimate for a body weight and suit with a previous check in that kit. Send neither. |
| JB-T-116 | JB-116 | Compare known vectors, reverse, dry land, zero, keyboard and two successive pairs. Delete one or all. At High, compare a fresh bed pick at x −3, z −24 ft in both systems. | Compare several measured segments and their reverse courses in either unit system. |
| JB-T-117 | JB-117 | Cancel, accept, check timing removal and unchanged received values. An obscured touch or right-click must leave the limit alone and require a new choice on the bare bed. | Choose whether to use the measured depth as a personal limit. |
| JB-T-119 | JB-119 | Try touch, keyboard, hidden layer and fallback. | Learn about objects and terms without hitting a tiny target. |
| JB-T-120 | JB-120 | Read Pre-Dive through the underwater reminder, then Post-Dive through log verification. | Keep the full talk available through the return. Passage recovery follows JB-065 and JB-111. |
| JB-T-121 | JB-121 | After loading disconnect. For example, invited and malformed arrivals, use the keyboard to reach Emergency Information. Inspect 911, DAN and park contacts in order without calling. Close and check focus. | Reach 911 first, then DAN and the park office. |
| JB-T-124 | JB-124 | Regenerate independently. A different checked-in result must fail staging. Inspect the served clock and reference readings. | The hosted comparison must match the reviewed synthetic example when rebuilt. |
| JB-T-G1 | JB-G1 | At 320 × 568 try the first action with and without graphics. | Choose a destination from the welcome screen. |
| JB-T-144 | JB-144 | Find the fixed pin, moving shore, exposed point, tree and shale shelf. Try both tours above and below the illustrated tip. | Visitors and dialogue agree with exposure. The shore marker continues to follow the water. |
| JB-T-G3 | JB-G3 | Meet both guides. Spend most of the adventure underwater. Notice movement, pause, inspect a landmark and resume. See a complete circuit of the tree and recognize returning terrain. | Spend most of the story underwater with both buddies. Recognize the way back. Pause and resume follow JB-009 and JB-037. |
| JB-T-145 | JB-145 | Create a link without exchanging files. Preserve previous invitations. Preview optional identity fields and verify the QR payloads independently. Require a separate MySSI scan before relying on them. | Check the identity being shared. Test the codes separately under JB-137. |
| JB-T-G5 | JB-G5 | Compare the guest view, editor and Free swim computer. Check isolation after a second invitation. | Reading the plan never edits it. |
| JB-T-G6 | JB-G6 | Serve one isolated candidate. JB-L5 retired the offline copy. Verify the published bytes against the reviewed build. | Compare one trial against the reviewed files. |
| JB-T-G7 | JB-G7 | Choose Explore on my own. Inspect a place through Shore guide without starting Adventure. Return to overview. Check the separate Adventure shortcut and the three choices at phone width. | Go straight to a place without replaying the story. |
| JB-T-G8 | JB-G8 | Open Adventure, reject mixed fragments and confirm no public writer during delayed invitation copy success and failure. | A public view link carries no invitation or private fields. |
| JB-T-149 | JB-149 | Wait through the end of motion and audio at a check-in. Require the same exchange until the guest advances. Advance once, go back and repeat with keyboard, reduced motion and text only. | The buddies wait for you to continue. |
| JB-T-150 | JB-150 | Start with clean settings and expect silence. Enable sound, listen to both themes, submersion and return. Mute mid-cue. Check cancellation, backgrounding and exit. Try stored preferences separately. Repeat without motion or graphics. | Choose whether to listen. |
| JB-T-G10 | JB-G10 | Hold the opening composition through the conversation. Check surface reflections, continuous boat travel, the beam from descent to ascent, animal reveals and new finds on the return. Inspect each shot in portrait, landscape and reduced motion. | Let the action be understandable without chasing the viewpoint. |
| JB-T-G11 | JB-G11 | Check all sixteen headings against geographic north, compare depth and temperature at the surface and underwater, turn toward and away from landmarks, and verify entry, exit and replay in both modes. | Tell the heading, depth and example temperature during the swim. |
| JB-T-148 | JB-148 | Compare the private gas card to the plan, excluding contact fields and private consumption data. | Use the current time and pressures. |
| JB-T-G14 | JB-G14 | Open a shared URL as a guest. Decode fields. Delay a failed copy while switching views. Keep manual recovery in the original Pro preview. | Create and preview one link in Pro. A failed copy stays with that preview under JB-056. |
| JB-T-155 | JB-155 | Descend from the surface, rise back through it and descend again using touch and keyboard. Compare depth with the surface crossing. Approach exposed rock from Shale shelf, try to cross the crown and descend again at normal and slow frame rates. | Surface and descend under your own control. |
| JB-T-156 | JB-156 | Pause on the map at two positions. Compare the marker with the camera position and direction at both. Check headings separately under JB-G11. | See where you are in the cove. |
| JB-T-157 | JB-157 | Move away from the entry. Recover to the inlet and verify the actual inlet view. Repeat without the atlas or visible buddies. | Find your way back to the inlet. |
| JB-T-L1 | JB-L1 | Compare seasons at one location, check units and layer ranges, then return to the original outing. | Compare the example water at different depths and seasons. |
| JB-T-L2 | JB-L2 | Follow a second light across the guest’s beam, turn, go back and repeat with motion off. | Recognize what the buddy found on the return as a separate discovery. |
| JB-T-L3 | JB-L3 | Match diver art and signals across Meet Wink and Bubbles, map, Adventure and Free swim. Inspect scale, lamps and the silent guest’s hand. Follow belongs to the earlier replay. | Recognize each guide and separate their gear and gestures from yours. |
| JB-T-L4 | JB-L4 | Compare day and night, including delayed artwork, the return line and the sky over the inlet. | Recognize day or night throughout the outing. |
| JB-T-L5 | JB-L5 | Send a current outing with manual buddy entry. Open it without downloading or transferring any files. Check that local photo selection is optional and no image travels with the link. | Share an outing by link and show codes on screen. |
| JB-T-L6 | JB-L6 | Reset portrait and landscape views. Check both frame edges, road, shore, landmark registration and unchanged measurements. | Keep land and water continuous, the road distinct and measurements aligned when entering or resetting the map. |
| JB-T-L7 | JB-L7 | Check Back and focus in both orientations. The parking link precedes Bubbles. Neither place links to the other. | Find both as separate destinations. Return to the same entry. |
| JB-T-B6-1 | JB-B6-1 | Open a metric proposal, edit the Pro plan, reread Plan and check gear pickup, the lake pin, pass and QR choices. | Read what was sent without editing the received copy. |
| JB-T-B6-2 | JB-B6-2 | Round-trip Denver time and reject the gap and fold. Compare night with day. Exercise unscheduled v1 bytes at codec level only. The current editor requires time. | Keep one clear local time through sending and opening. |
| JB-T-B6-4 | JB-B6-4 | Identify landmarks, follow the pair, swim freely and check a distance in both unit systems. | Take time to look around the cove. |
| JB-T-B6-5 | JB-B6-5 | Inspect the site for private traces and the local lab. Check the private Pro review, Free swim and synthetic comparison separately. Replay the retired Follow control only at its original revision. | Limit demonstrations to the agreed examples and private reviews. Keep the research lab local and give no operational verdict. |
| JB-T-125 | JB-125 | Have two new visitors independently open the same ordinary address. Can each find the example and three choices without setup and tell that no meeting was arranged? See [participant procedure](#participant-procedure). | Everyone can open the same example without an invitation, date or personalization. |
| JB-T-126 | JB-126 | Generate A and B separately with different times, hosts and field sets. Open A, B, A by tapping messages. Compare every field, including omissions and codes, against each source. Repeat with separate tabs and a forwarded copy. | Opening B after A shows B. Reopening A still shows A. |
| JB-T-127 | JB-127 | Offer only dive routes. Reject a shore or unresolved objective on transfer and verify the guest reader separately. | Choose the tree, shale shelf or wildlife. |
| JB-T-128 | JB-128 | Open Post-Dive directly. Account for all divers, invite actual observations and verify logs without claiming the objective was met. | Ask what happened. |
| JB-T-129 | JB-129 | Read both decks without relying on color and identify speech, actions and evaluation prompts. | A guide can tell at a glance what to read and what to do, including after a pause. |
| JB-T-130 | JB-130 | Finish the story and exit freely. Verify no guest log or required debrief. Find optional external logging codes separately under JB-137. | Use a personal log elsewhere or simply finish at South Shore. |
| JB-T-131 | JB-131 | Compare spoken values against the full validated dive or untouched example. Reject a missing pressure or time. | Read supplied numbers. Ask about missing ones without promising to read them. |
| JB-T-132 | JB-132 | Compare arrival, details, guest Plan and private briefing against a scheduled invitation. Test missing and prose-only times separately as reader fixtures. Never infer structured time from prose. | An hour written in meeting details must not appear alongside a denial that any time was given. |
| JB-T-133 | JB-133 | Compare all 16 values at the end of a known exposure and after an independently calculated interval. Contrast a fresh start. | An earlier exposure still affects the next example after time at the surface. |
| JB-T-134 | JB-134 | Reject nonfinite or unsupported inputs and verify that no previous time survives. Compare with a valid zero and a bounded search. | An invalid example supplies no number. |
| JB-T-135 | JB-135 | In an isolated copy change one reference and require rejection for that reason. Restore it and repeat successfully. | A changed reference stops the build. |
| JB-T-136 | JB-136 | Inspect welcome, Explore and Plan links on a shop invitation. Compare the emergency reference. Raise the water. | The group meets at the supplied address. Each lake link targets 37.1362093,−104.5615334. Parking access is conditional. |
| JB-T-137 | JB-137 | Decode the site, example professional and synthetic buddy independently. Check names and IDs, changed invitations, no buddy, damaged links and isolation. Check MySSI separately on a phone. | Identify the site and diver by name and ID for this copy. Omitted buddy details stay absent. |
| JB-T-138 | JB-138 | Inspect the shipped inventory and rendered comparison for raw records, engine files and local paths. Compare with the approved synthetic output. | Only the approved synthetic output travels with the site. |
| JB-T-139 | JB-139 | Open the holding page in isolation. Check that downtime makes no claim about the trip. | A service problem says nothing about whether a trip will happen. |
| JB-T-158 | JB-158 | Open the ordinary address three times. Choose each path in one action. Repeat without graphics. | One choice takes you there. |
| JB-T-159 | JB-159 | Choose Explore on my own. Verify the South Shore overview with no panel or selected tool. Open Whole lake, inspect the dam, then return. Open the guide, find the tree, buddy memory, wildlife and shoreline changes, close and reopen. Repeat entry from Plan. | Open the single Shore guide when you need it. |
| JB-T-160 | JB-160 | Close the guide. Compare the distinct idle controls with open Guide and Measure. Confirm visible focus separately. | Closed tools look available and unselected. |
| JB-T-161 | JB-161 | Open and dismiss a marked term by touch and keyboard. Check focus, contrast, wrapping and absence of the repeated glossary. | A colored dotted underline opens a definition. |
| JB-T-162 | JB-162 | Try the three header destinations from separate swims. Check settings, compass, QR, View options, gas return and bookmarks. Resize in landscape. | Use the same navigation as the rest of the guide without a reload. |
| JB-T-163 | JB-163 | Drag, hold still and release. Repeat up and down and check keyboard steering, waterline and terrain boundaries. | Drag to steer horizontally and vertically. Hold to continue straight. |
| JB-T-164 | JB-164 | Release inside and outside. Cancel, lose capture, blur, open View options and hide the tab. Verify no drift on return. | Let go to stay put. |
| JB-T-165 | JB-165 | With characters and motion on, check continuity through the local views and into and out of Free swim. On the historical photographs expect no animated divers. Inspect with motion off and verify the story retains its own pace. | Look for the pair from the map or swim after them yourself. |
| JB-T-166 | JB-166 | Compare depth, time, gas and NDL with a fixed trace and a changing one in both unit systems. Interrupt with a hidden tab or options. Repeat stationary with reduced motion. | The computer uses your depth history, including time at rest. |
| JB-T-167 | JB-167 | Cross 500 psi from above in both unit systems. Check one announcement and a persistent warning while submerged. Surface and check that the ascent prompt clears. | Watch for the low gas alert. |
| JB-T-168 | JB-168 | Cross 200 psi underwater, at the surface and on descent afterward. Check the reason, no reload and no automatic new swim. | The swim ends if you have yet to surface. |
| JB-T-169 | JB-169 | Reenter after voluntary and forced exits. Compare initial gauge, time and tissue state with a new session. Check that Pro history stays separate. | Each swim starts independently. |
| JB-T-170 | JB-170 | Find light, water and season without opening application Settings. Toggle each option and compare the visible scene with the indicated state. Locate About beside Settings and verify the position chart and inlet return. | Look for the same View options symbol on the map and underwater. |
| JB-T-171 | JB-171 | Exit at the staging area, underwater and on completion. Compare framing with a fresh overview and check tools. Repeat with Escape. Resume a paused shot and compare speech and view. Check the Adventure shortcut. | Leave the story at any point and see the whole cove with no panel selected. |
| JB-T-172 | JB-172 | Look straight up and obliquely through clear and seasonal water. Compare day, night and the lamp, motion and stillness. Cross the surface at several pool levels. Check cutaway separately and inspect depth readings. | Light ripples and reflections change with viewpoint, visibility and time of day. |
| JB-T-173 | JB-173 | Verify Pro starts off. Choose Read the plan on a fresh visit, then with a dated message. Compare Plan in the header. Check missing graphics and rejection of retired inputs separately. | Read the plan opens the guest view. |
| JB-T-174 | JB-174 | Check the house after focusing a place. Compare the right and top offsets from each scene. Try Clear water, Lake water and Cutaway under View options. | Use the house to reset the map and View options to change the water. |
| JB-T-175 | JB-175 | Compare December through February at the seven depth samples. Check 49°F for late fall and the summer drop separately. Compare guide, swim and replay. | The winter illustration stays at 39°F or 4°C. |
| JB-T-176 | JB-176 | Check every guide entry for an icon, description and working destination. Find boat traffic at the inlet, a crayfish in Rock garden and summer temperatures under Thermocline. Repeat by keyboard. | Find observations under places and compare temperatures by depth under Thermocline. |
| JB-T-177 | JB-177 | Read the credit, model limits, disclaimer and inline sources in About. Follow an elevation back to the [site sources](../SOURCES.md). | Distinguish a reference image from an underwater measurement. |
| JB-T-178 | JB-178 | Select the second place. Check the trailhead name, location and restored focus. | Restroom follows South Shore and identifies South Shore Trailhead. |
| JB-T-179 | JB-179 | Read seven depths across five profiles. Check 2–20 ft, object order and text with touch and keys. Check metric equivalents. Verify the level control beside its notes at 320 px and reset the shore. | Read temperatures across seasons, change the sight range and move the shoreline. |
| JB-T-180 | JB-180 | Read the field pages about Sopris, fish and the illustrated tree. Repeat without 3D. Check slide titles, links, manual navigation and stories. | Keep the chosen title and read straight through. |
| JB-T-181 | JB-181 | Follow the fork in the light to the tree, then the school. Also complete the eight-stop tour with its sixth-stop reveal. Test Back and Exit. | The discovery unfolds without answering a question. |
| JB-T-182 | JB-182 | Read all four slides, operate the light study and return to the original button. Check missing art, reduced motion and a narrow screen. | Read Meet Wink and Bubbles and return to the guide. |
| JB-T-183 | JB-183 | Compare both lines with Voice. Hold startup and release it at 320 × 568. Check the image ratio before and after. | The same invitation fits the illustration before and after loading. |
| JB-T-184 | JB-184 | Switch both preferences. Compare header height, name, location, QR and date at phone width on the map, Plan and in Free swim. | Retain the site name and location across modes. Imperial or Metric and Light or Dark are two-way choices. Plan keeps the brand. |
| JB-T-185 | JB-185 | Compare the same tree at 2 and 20 ft. Restore seasonal visibility. Check Clear water, reentry and Adventure. | Adjust visibility for one swim and restore seasonal conditions. |
| JB-T-186 | JB-186 | Switch both ways. Check the same lake elevation, guide, map, guest plan and swim readings. Preserve unfinished editor entries. | Read the lake level, scene, computer and guest plan in the chosen system. |
| JB-T-187 | JB-187 | Backtrack and edit the same plan, then switch Tools and return. Confirm the previous frozen guest copy remains separate. | Edit, rehearse and review the outgoing copy. Later edits stay out of that copy. |
| JB-T-188 | JB-188 | Exercise all current variants, malformed input, ordinary entry and Adventure. Check the staged inventory and delivered root. | Use the root address and the current message. Unsupported input identifies a failed link. |
| JB-T-189 | JB-189 | At 320 and 390 px check kit including snorkel and SMB, grouped exposure protection, shop and pass links before meeting. Check absence of section shortcuts and shop phone or street text. | Find the snorkel and marker buoy in the kit and seasonal gear under exposure protection. |
| JB-T-190 | JB-190 | Enlarge the site code from welcome, Plan and Free swim. Decode, close and verify focus. Remove the encoder on a separate visit. | The generated site QR carries `site;1021618`. Check the listing independently in MySSI. |
| JB-T-191 | JB-191 | Open each dive type with daytime and overnight meeting times. Verify the Night preview describes a meeting-time assumption, independent of screen theme. Keep the actual dive time open. Check a shore visit separately. | Learn what each type means for this cove. |
| JB-T-192 | JB-192 | Follow the four required steps and compare guest sections in order. Verify explicit whole-plan Review before sharing. | Relate meeting, route, dive and buddy details to guest sections. |
| JB-T-193 | JB-193 | Use a local synthetic code and no external requests. Replace it with a non-buddy code. Attempt preview during a replacement and after failure. Verify neither exposes the previous identity. Try editing, unchecking, reversed completions and manual recovery. | Read a photo or enter details manually. |
| JB-T-194 | JB-194 | Compare the QR bytes for manual and imported contacts, with and without a professional ID. Check leading zeroes, malformed suffixes and the invitation reader. Check actual MySSI separately. | Check the regenerated code before accepting a match, including an optional professional ID. |
| JB-T-195 | JB-195 | Surface in daylight and aim toward the sun. Inspect the sky, sparse clouds and disc. Compare night, clear and seasonal views from below. Inspect restored overhead map after exit. | Surface in sunshine and see the light through the water below. |
| JB-T-196 | JB-196 | Compare each of four steps with its section in a fresh tab. Confirm only one section is visible and Tools shows no plan or readings comparison. | Switch views without exposing another step. |
| JB-T-197 | JB-197 | Clear each required value, including conditional identity fields. Look for a red star and check focus, blocked advance, Review, Briefing and copy. Return to fix it. Replaces JB-001. | Supply date, Mountain time, location, route, depth, total time, oxygen and start, turn and reserve pressures. |
| JB-T-198 | JB-198 | Try 60 ft, 18.288 m and one millionth over each. Include bed transfer, imported values and timed legs. | Check the original quantity before conversion. |
| JB-T-199 | JB-199 | Try a 60 ft air dive for 41 minutes. In the [60-minute timed fixture](../../tests/clearance.test.cjs) verify the first failed direct-ascent projection at 42 minutes elapsed. Remove the calculator. Check rejection on every exit to a usable plan. | Check the complete exposure and projected ascent. |
| JB-T-200 | JB-200 | Compare 10 and 12 L divers on the same swim. Recheck turn independently. Change a rate after proofreading, then try to share and brief. | Budget to the turn and surface with reserve intact. |
| JB-T-201 | JB-201 | Enter on the untouched example. Edit and backtrack. Try a received link, photo replacement and interrupted share. Match depth, duration, turn, gas and optional timings to Review. | Choose Pre-Dive or Post-Dive in private. |
| JB-T-202 | JB-202 | Compare the course criteria, four critical items per form and minimum scores. Open Post-Dive first. Read without color at enlarged size. | Read scoring separately from what to say. |
| JB-T-203 | JB-203 | Compare the final slide for a timed swim and an untimed proposal. Check the scheduled or assumed turn, turn pressure, group control, buddy location, gas checks and problem response. Verify the emergency plan location and working oxygen check before entry. | Check the group and gas during the dive. |
| JB-T-204 | JB-204 | Compare About with the original disclaimer, site sources, licenses, nine fixtures and comparison results. Check readability in both themes. Exclude raw logs. | Distinguish observed values from synthetic comparison cases and example water settings. |
| JB-T-205 | JB-205 | At 6,177.53 ft check the camera above the illustrative tree, looking south at the pin. Open Look ashore from the surface. Find the gravel point on the left. Compare 6,181.32 ft, rotate, drag and repeat without 3D. | Identify the point at Reset. The higher example covers it. Read the written direction if graphics fail. |
| JB-T-206 | JB-206 | From Explore zoom out on the same map. Find the river, both shores and dam. Turn north, center each place, pan, return and open Past shorelines. Repeat without graphics. | All four landmarks fit. Moving away clears a stale place. A date change preserves photo position. Back restores the prior view. A fallback still covers the reservoir. |
| JB-T-207 | JB-207 | On a phone and desktop follow the [Pueblo and Blue Hole comparison](#planner-parity). Enlarge the site code, try the three choices and repeat with an invitation. | Corresponding controls lead directly to the same tasks. The enlarged code identifies Trinidad, the buddies return to shore, Explore reaches the dam and Plan identifies the applicable meeting and proposal. |
| JB-T-001 | JB-001 | Historical only. Complete dive required under JB-197. Prior exercise at 913d9be. | Follow the retirement or successor in [History](REQUIREMENTS.md#history). |
| JB-T-016 | JB-016 | Historical only. Guide no longer takes notes. Prior exercise at 913d9be. | Follow the retirement or successor in [History](REQUIREMENTS.md#history). |
| JB-T-029 | JB-029 | Historical only. Private cards replace screen handoffs under JB-201. Prior exercise at 913d9be. | Follow the retirement or successor in [History](REQUIREMENTS.md#history). |
| JB-T-038 | JB-038 | Historical only. Private cards replace screen handoffs under JB-201. Prior exercise at 913d9be. | Follow the retirement or successor in [History](REQUIREMENTS.md#history). |
| JB-T-049 | JB-049 | Historical only. Special cases remain with the trained guide. Prior exercise at 913d9be. | Follow the retirement or successor in [History](REQUIREMENTS.md#history). |
| JB-T-066 | JB-066 | Historical only. Private cards replace screen handoffs under JB-201. Prior exercise at 913d9be. | Follow the retirement or successor in [History](REQUIREMENTS.md#history). |
| JB-T-G13 | JB-G13 | Historical only. Private cards replace screen handoffs under JB-201. Prior exercise at 913d9be. | Follow the retirement or successor in [History](REQUIREMENTS.md#history). |
| JB-T-B6-3 | JB-B6-3 | Historical only. Private cards replace screen handoffs under JB-201. Prior exercise at 913d9be. | Follow the retirement or successor in [History](REQUIREMENTS.md#history). |
| JB-T-140 | JB-140 | Historical only. Private cards replace screen handoffs under JB-201. Prior exercise at 913d9be. | Follow the retirement or successor in [History](REQUIREMENTS.md#history). |
| JB-T-003 | JB-003 | Historical only. Earlier exercise at `413fa58`. Use JB-188 for current work. | Follow the retirement or successor in [History](REQUIREMENTS.md#history). |
| JB-T-048 | JB-048 | Historical only. Earlier exercise at `413fa58`. Use JB-187 for current work. | Follow the retirement or successor in [History](REQUIREMENTS.md#history). |
| JB-T-122 | JB-122 | Historical only. Earlier exercise at `413fa58`. Use JB-188 for current work. | Follow the retirement or successor in [History](REQUIREMENTS.md#history). |
| JB-T-123 | JB-123 | Historical only. Earlier exercise at `413fa58`. Use JB-188 for current work. | Follow the retirement or successor in [History](REQUIREMENTS.md#history). |
| JB-T-118 | JB-118 | Historical only. Keep the fixed-track model tests as historical checks. No credit toward JB-166. | Follow the retirement or successor in [History](REQUIREMENTS.md#history). |
| JB-T-002 | JB-002 | Historical only. V02 retained in 21bbb15, docs/DESIGN.md line 38. See JB-054 and JB-055 for successors. | Follow the retirement or successor in [History](REQUIREMENTS.md#history). |
| JB-T-050 | JB-050 | Historical only. V50. Preserve the former file case in history. Replay one-tap opening and late failures under JB-054 and JB-056. | Follow the retirement or successor in [History](REQUIREMENTS.md#history). |
| JB-T-073 | JB-073 | Historical only. Original bytes, old links and new links resolve to their intended editions on the test host. Verify clean and returning users separately. | Follow the retirement or successor in [History](REQUIREMENTS.md#history). |
| JB-T-081 | JB-081 | Historical only. See the original exercise at `7439966`. Follow JB-141 and JB-133 separately. | Follow the retirement or successor in [History](REQUIREMENTS.md#history). |
| JB-T-082 | JB-082 | Historical only. See the original exercise at `7439966`. Follow JB-142 and JB-134 separately. | Follow the retirement or successor in [History](REQUIREMENTS.md#history). |
| JB-T-104 | JB-104 | Historical only. See the original exercise at `7439966`. Follow JB-143 and JB-135 separately. | Follow the retirement or successor in [History](REQUIREMENTS.md#history). |
| JB-T-G2 | JB-G2 | Historical only. See the original exercise at `7439966`. Follow JB-144 and JB-136 separately. | Follow the retirement or successor in [History](REQUIREMENTS.md#history). |
| JB-T-G4 | JB-G4 | Historical only. See the original exercise at `7439966`. Follow JB-145 and JB-137 separately. | Follow the retirement or successor in [History](REQUIREMENTS.md#history). |
| JB-T-106 | JB-106 | Historical only. See the original exercise at `7439966`. Follow JB-146 and JB-138 separately. | Follow the retirement or successor in [History](REQUIREMENTS.md#history). |
| JB-T-052 | JB-052 | Historical only. See the original exercise at `7439966`. Follow JB-147 and JB-139 separately. | Follow the retirement or successor in [History](REQUIREMENTS.md#history). |
| JB-T-G12 | JB-G12 | Historical only. See the original exercise at `7439966`. Follow JB-148 and JB-140 separately. | Follow the retirement or successor in [History](REQUIREMENTS.md#history). |
| JB-T-G9 | JB-G9 | Historical only. Retain the exercise at `3cf071f`. Follow JB-149, JB-150 separately. | Follow the retirement or successor in [History](REQUIREMENTS.md#history). |
| JB-T-086 | JB-086 | Historical only. Retain the exercise at `3cf071f`. Follow JB-151, JB-152 separately. | Follow the retirement or successor in [History](REQUIREMENTS.md#history). |
| JB-T-044 | JB-044 | Historical only. Retain the exercise at `3cf071f`. Follow JB-153, JB-154 separately. | Follow the retirement or successor in [History](REQUIREMENTS.md#history). |
| JB-T-G15 | JB-G15 | Historical only. Retain the exercise at `3cf071f`. Follow JB-155, JB-156, JB-157 separately. | Follow the retirement or successor in [History](REQUIREMENTS.md#history). |
| X01 | JB-062, JB-200 | Add three rows, remove the first and compare the two remaining labels and values. Use [the row replay](#replay-notes). | Row 2 keeps the 18 L/min outcome and row 3 the 12 L/min outcome, each under its own legend. |
| X02 | JB-062, JB-200 | Use the SI boundary below. Raise reserve from 100.94 to 100.95 then restore. Add the same row and remove the original. Change rate to 19 and back. | A consistent diver and pass or failure with readable thresholds. |
| X03 | JB-110, JB-112, JB-198 | Open the SI route below. Read the outbound and return at 2:00 and 23:00 and the turn. Switch twice. | The shallower leg never reads deeper than the limit. |
| X04 | JB-012, JB-112 | Compare guestValues, describe, issue and comparePressures for the two pressure pairs below. | Valid strict pressures remain numerically distinct in the chosen display. |
| X05 | JB-027, JB-056 | Use the two-tab replay below with Web Locks. Finish A with success then repeat with denial. Retry B after each. | Refuse overlap. Only A offers fallback on denial. Retry writes B. |
| X06 | JB-027, JB-056 | Parent-only failure reproduction at 4962817. Remove Web Locks from both test pages. Finish B then allow A to succeed. | After the newer successful copy the sender can identify the actual destination. |
| X07 | JB-027, JB-056 | Parent-only failure reproduction at 4962817. Repeat without Web Locks but deny A after B succeeds. | B remains the destination. |
| X08 | JB-004, JB-005, JB-187 | Open a malformed fragment then a valid B in A. Also run the current JB-004 browser case. | Failure identifies the example. B replaces the visible proof. Explicit Pro return restores the unrelated edit. |
| X09 | JB-109, JB-199 | Use the 12 L case and shorten the last leg per numeric replay. Distinguish approval from ascent-rate enforcement. | Determine whether the projection itself imposes a leg speed limit. |
| X10 | JB-B6-2, JB-132, JB-197 | Pass 2027-03-14 02:30, 2027-11-07 01:30 and 2027-03-14 03:00 to Outing.encode with a valid shop meeting. Decode the accepted time. | Reject missing and ambiguous Denver minutes. Keep 03:00. |
| X11 | JB-185 | Run the selected outing filter below. Check Lake water visibility in Free swim. | Enter the swim and observe the changed visibility. |
| X12 | JB-187 | Run the same filter. Check the one editable plan case. | Open the page and return to the guest after preview and briefing. |
| X13 | JB-198 | Use the 10 min SI case. Test 60 ft and 18.288 m, then add 0.000001 of each source unit. | Allow equality and reject both larger quantities at depth. |
| X14 | JB-166, JB-167, JB-168, JB-169 | Run the 10 m pressure probe below and a fresh lens. Compare flags to lens formatting. | Thresholds use actual psi. Underwater end at 200, new tank on entry. |
| X15 | JB-147, JB-124, JB-151 | Run the local package commands and compare the fixed generator output to the root. | Tracked comparison and both stage hashes agree. |
| X19 | JB-062, JB-197, JB-200 | From the contribution guide follow S4 and X01. Compare accessible status, focus and visible rows after first and middle removal. Enter 999, correct to 12, tab out, confirm reset. | Both feedback paths keep the same identifiers and recovery restores agreement. |
| X18 | JB-199 | Run the 60 min fixture in JB-T-199. Map Itinerary.describe stages to [min, m]. Use limits.inspect with station 0.81, oxygen 21, high 85, gap null, depthM 18.288, ata 1.4 and buffer 0. Read current.firstOutside. | The failed projection occurs before a 60-minute route ends. |
| X17 | JB-062, JB-197, JB-200 | Repeat X01 after first and middle removals. Set the second remaining rate to 999 then back to 12. | Preserve one correct identifier in success, validation error and recovery. |
| X16 | JB-200 | Run the 12 L timed and SI cases in numeric replay, comparing unrounded values. | Independent demand integration agrees to 0.000001 bar. |
| Auto-N1 | JB-098 | [Node suite](#browser-replay) · Locate “JB-098 same state, gas, pressure and high factor across three projections”. | Named assertions complete. |
| Auto-N2 | JB-099 | [Node suite](#browser-replay) · Locate “JB-099 whole minutes stay independent of nearest rounding and sample cadence”. | Named assertions complete. |
| Auto-N3 | JB-100 | [Node suite](#browser-replay) · Locate “JB-100 separate caps, outside, zero, invalid rates and local traces”. | Named assertions complete. |
| Auto-N4 | JB-197 | [Node suite](#browser-replay) · Locate “JB-197 missing quantity or team fails closed and pressure order is strict”. | Named assertions complete. |
| Auto-N5 | JB-198 | [Node suite](#browser-replay) · Locate “JB-198 unrounded depth in either unit system”. | Named assertions complete. |
| Auto-N6 | JB-199 | [Node suite](#browser-replay) · Locate “JB-199 full-depth NDL and direct ascent failure between timed points”. | Named assertions complete. |
| Auto-N7 | JB-200 | [Node suite](#browser-replay) · Locate “JB-200 independently integrated turn and reserve across the entire team”. | Named assertions complete. |
| Auto-N8 | JB-090 | [Node suite](#browser-replay) · Locate “JB-090 paired nitrogen constants through descent, hold and ascent”. | Named assertions complete. |
| Auto-N9 | JB-091 | [Node suite](#browser-replay) · Locate “JB-091 first failed minute stays distinct from display, missing and capped results”. | Named assertions complete. |
| Auto-N10 | JB-092 | [Node suite](#browser-replay) · Locate “JB-092 synthetic clocks, cap status and all original projections remain independent”. | Named assertions complete. |
| Auto-N11 | JB-091 | [Node suite](#browser-replay) · Locate “JB-091 machine precision ties keep the immediate test distinct from zero whole minutes”. | Named assertions complete. |
| Auto-N12 | JB-091 | [Node suite](#browser-replay) · Locate “JB-091 preserve the strict direct-ascent comparison for a nearly saturated initial state”. | Named assertions complete. |
| Auto-N13 | JB-078 | [Node suite](#browser-replay) · Locate “JB-078 total includes both surface transitions, the loop and exactly one stop”. | Named assertions complete. |
| Auto-N14 | JB-078 | [Node suite](#browser-replay) · Locate “JB-078 integrate an independent high resolution reference over the original curve”. | Named assertions complete. |
| Auto-N15 | JB-079 | [Node suite](#browser-replay) · Locate “JB-079 every diver shares a single cursor and seeks backwards without drift”. | Named assertions complete. |
| Auto-N16 | JB-080 | [Node suite](#browser-replay) · Locate “JB-080 constraints belong to the example only, no silent rounding or coercion”. | Named assertions complete. |
| Auto-N17 | JB-188 | [Node suite](#browser-replay) · Locate “JB-188 retired notices and original query fragments fail closed”. | Named assertions complete. |
| Auto-N18 | JB-172 | [Node suite](#browser-replay) · Locate “JB-172 the reverse water surface follows pool level without covering cutaway or surface views”. | Named assertions complete. |
| Auto-N19 | JB-187 | [Node suite](#browser-replay) · Locate “JB-187 the invitation session owns no briefing or scenario switches”. | Named assertions complete. |
| Auto-N20 | JB-G3 | [Node suite](#browser-replay) · Locate “JB-G3 one complete orbit and an exact retrace at every lake level”. | Named assertions complete. |
| Auto-N21 | JB-G7 | [Node suite](#browser-replay) · Locate “JB-G7 public fragments reject extra fields, bounds and legacy edits”. | Named assertions complete. |
| Auto-N22 | JB-G10 | [Node suite](#browser-replay) · Locate “JB-G10 surface wakes and shot-specific habitat stay in their own scenes”. | Named assertions complete. |
| Auto-N23 | JB-G11 | [Node suite](#browser-replay) · Locate “JB-G11 camera headings use true north and seasonal readings follow the selected month”. | Named assertions complete. |
| Auto-N24 | JB-G11 | [Node suite](#browser-replay) · Locate “JB-G11 marker bearings cross north and respect projection, pitch and actual dialogue bounds”. | Named assertions complete. |
| Auto-N25 | JB-187 | [Node suite](#browser-replay) · Locate “JB-187 mixed units preserve exact pressure ordering”. | Named assertions complete. |
| Auto-N26 | JB-054, JB-188 | [Node suite](#browser-replay) · Locate “JB-054 JB-188 reject retired and damaged copies, omit workflow and private fields”. | Named assertions complete. |
| Auto-N27 | JB-L1 | [Node suite](#browser-replay) · Locate “JB-L1 late fall is mixed and summer changes gradually across the layer”. | Named assertions complete. |
| Auto-N28 | JB-L2 | [Node suite](#browser-replay) · Locate “JB-L2 one walleye holds beside the return shelf through every water setting”. | Named assertions complete. |
| Auto-N29 | JB-L1 | [Node suite](#browser-replay) · Locate “JB-L1 separated layers hold steady between temperature breaks”. | Named assertions complete. |
| Auto-N30 | JB-L5 | [Node suite](#browser-replay) · Locate “JB-L5 guests and guides never need file transfers”. | Named assertions complete. |
| Auto-N31 | JB-L6 | [Node suite](#browser-replay) · Locate “JB-L6 wider basin is checked, agrees with the cove and shares every seam segment”. | Named assertions complete. |
| Auto-N32 | JB-L7 | [Node suite](#browser-replay) · Locate “JB-L7 the trailhead is a dry, named destination outside the inner map”. | Named assertions complete. |
| Auto-N33 | JB-067 | [Node suite](#browser-replay) · Locate “JB-067 the shared safety stop tracks the return at every water setting”. | Named assertions complete. |
| Auto-N34 | JB-067 | [Node suite](#browser-replay) · Locate “JB-067 slow rendering does not extend the stop clock or jump the camera”. | Named assertions complete. |
| Auto-N35 | JB-175 | [Node suite](#browser-replay) · Locate “JB-175 winter is ten degrees cooler than late fall with independent visibility”. | Named assertions complete. |
| Auto-N36 | JB-112 | [Node suite](#browser-replay) · Locate “JB-112 round only guest conversions and keep adjacent pressure limits distinct”. | Named assertions complete. |
| Auto-N37 | JB-137, JB-194 | [Node suite](#browser-replay) · Locate “JB-137 JB-194 preserve the exact buddy payload through every current invitation”. | Named assertions complete. |
| Auto-N38 | JB-105 | [Node suite](#browser-replay) · Locate “JB-105 ZH-L16C matches 16 nitrogen pressures, required pressure, ceiling, lead and whole-minute limits”. | Named assertions complete. |
| Auto-N39 | JB-166 | [Node suite](#browser-replay) · Locate “JB-166 pressure follows actual linear changes and stationary time”. | Named assertions complete. |
| Auto-N40 | JB-167, JB-168, JB-169 | [Node suite](#browser-replay) · Locate “JB-167 JB-168 JB-169 raw crossings, surface exception and independent restart”. | Named assertions complete. |
| Auto-N41 | JB-167, JB-168 | [Node suite](#browser-replay) · Locate “JB-167 JB-168 exact crossings survive arithmetic roundoff”. | Named assertions complete. |
| Auto-N42 | JB-068 | [Node suite](#browser-replay) · Locate “JB-068 five legs including 15 ft stop, absolute pressures and both cylinders”. | Named assertions complete. |
| Auto-N43 | JB-069 | [Node suite](#browser-replay) · Locate “JB-069 closed inputs and signed differences before rounding”. | Named assertions complete. |
| Auto-N44 | JB-069, JB-B6-5 | [Node suite](#browser-replay) · Locate “JB-B6-5 JB-069 direct ascent research stays independent of the gas examples”. | Named assertions complete. |
| Auto-N45 | JB-101 | [Node suite](#browser-replay) · Locate “JB-101 signed model comparisons keep agreement separate from excluded readings”. | Named assertions complete. |
| Auto-N46 | JB-102 | [Node suite](#browser-replay) · Locate “JB-102 identify direct four-minute tissue and earliest largest difference per group”. | Named assertions complete. |
| Auto-N47 | JB-103 | [Node suite](#browser-replay) · Locate “JB-103 synthetic grouping stays out of recorded traces”. | Named assertions complete. |
| Auto-N48 | JB-087 | [Node suite](#browser-replay) · Locate “JB-087 record order, byte order, timestamp, gas and explicit alignment”. | Named assertions complete. |
| Auto-N49 | JB-088 | [Node suite](#browser-replay) · Locate “JB-088 hold projection uses all compartments and an independent input at the exact second”. | Named assertions complete. |
| Auto-N50 | JB-088 | [Node suite](#browser-replay) · Locate “JB-088 invalid snapshot histories never produce a paired estimate”. | Named assertions complete. |
| Auto-N51 | JB-089 | [Node suite](#browser-replay) · Locate “JB-089 synthetic snapshots stay fixed across pressure and GF changes”. | Named assertions complete. |
| Auto-N52 | JB-071 | [Node suite](#browser-replay) · Locate “JB-071 multilevel integral, independent station and dry oxygen references”. | Named assertions complete. |
| Auto-N53 | JB-071 | [Node suite](#browser-replay) · Locate “JB-071 equivalent units, pressure SAC on a different source tank, split leg and rated gas”. | Named assertions complete. |
| Auto-N54 | JB-068, JB-071 | [Node suite](#browser-replay) · Locate “JB-071 JB-068 existing comparison profiles match all legs, both gauges and mixes”. | Named assertions complete. |
| Auto-N55 | JB-071 | [Node suite](#browser-replay) · Locate “JB-071 reject incomplete references, unsupported units, gas, histories and bad times”. | Named assertions complete. |
| Auto-N56 | JB-074 | [Node suite](#browser-replay) · Locate “JB-074 repetitive N2 history, air interval and independent 16-compartment fixtures”. | Named assertions complete. |
| Auto-N57 | JB-071, JB-074 | [Node suite](#browser-replay) · Locate “JB-071 JB-074 time spacing includes the declared minimum after a nonzero timestamp”. | Named assertions complete. |
| Auto-N58 | JB-116 | [Node suite](#browser-replay) · Locate “JB-116 span, true north, correction, cycle and reverse wrap”. | Named assertions complete. |
| Auto-N59 | JB-188 | [Node suite](#browser-replay) · Locate “JB-188 old plan fragments cannot opt a visitor into Pro”. | Named assertions complete. |
| Auto-N60 | JB-084 | [Node suite](#browser-replay) · Locate “JB-084 independently integrated first compartment at an interpolated second”. | Named assertions complete. |
| Auto-N61 | JB-084 | [Node suite](#browser-replay) · Locate “JB-084 reference edits change comparisons only, after missing rows and caps”. | Named assertions complete. |
| Auto-N62 | JB-084 | [Node suite](#browser-replay) · Locate “JB-084 reject discontinuities, unsupported fields, units and malformed words”. | Named assertions complete. |
| Auto-N63 | JB-085 | [Node suite](#browser-replay) · Locate “JB-085 four controlled examples with different agreement and coverage”. | Named assertions complete. |
| Auto-N64 | JB-084 | [Node suite](#browser-replay) · Locate “JB-084 GF low affects only the low fixed ceiling and never the current gradient or direct ascent”. | Named assertions complete. |
| Auto-N65 | JB-083 | [Node suite](#browser-replay) · Locate “JB-083 all synthetic timelines are complete and finite”. | Named assertions complete. |
| Auto-N66 | JB-093 | [Node suite](#browser-replay) · Locate “JB-093 clock starts at its own phase and never reads ahead”. | Named assertions complete. |
| Auto-N67 | JB-093 | [Node suite](#browser-replay) · Locate “JB-093/094 held NDL and its failing tissue have the same origin”. | Named assertions complete. |
| Auto-N68 | JB-094 | [Node suite](#browser-replay) · Locate “JB-094 staging rejects redirected timing helper”. | Named assertions complete. |
| Auto-N69 | JB-095 | [Node suite](#browser-replay) · Locate “JB-095 six original observations, recent weights in chronological order”. | Named assertions complete. |
| Auto-N70 | JB-096 | [Node suite](#browser-replay) · Locate “JB-096 same state, different hold depths, direct ascent at 10 m/min”. | Named assertions complete. |
| Auto-N71 | JB-097 | [Node suite](#browser-replay) · Locate “JB-097 no interpolation, future samples or display settings in a depth window”. | Named assertions complete. |
| Auto-N72 | JB-B6-5 | [Node suite](#browser-replay) · Locate “JB-B6-5 absolute station pressure, dry oxygen and equivalent lengths”. | Named assertions complete. |
| Auto-N73 | JB-B6-5 | [Node suite](#browser-replay) · Locate “JB-B6-5 direct ascent, last whole hold and next minute straddle reference boundary”. | Named assertions complete. |
| Auto-N74 | JB-B6-2 | [Node suite](#browser-replay) · Locate “JB-B6-2 timed invitation variants, corruption and Denver DST gaps/folds”. | Named assertions complete. |
| Auto-N75 | JB-075 | [Node suite](#browser-replay) · Locate “JB-075 reference pressure belongs to the SAC, independent of station and display”. | Named assertions complete. |
| Auto-N76 | JB-075 | [Node suite](#browser-replay) · Locate “JB-075 one demand, four fills. Internal volume and rated capacity are distinct”. | Named assertions complete. |
| Auto-N77 | JB-075 | [Node suite](#browser-replay) · Locate “JB-075 pressure provenance and bounded, unambiguous inputs”. | Named assertions complete. |
| Auto-N78 | JB-076 | [Node suite](#browser-replay) · Locate “JB-076 unlimited demand is separate from empty gauge. Team is one snapshot”. | Named assertions complete. |
| Auto-N79 | JB-076 | [Node suite](#browser-replay) · Locate “JB-076 only actual deficits count at the depletion boundary”. | Named assertions complete. |
| Auto-N80 | JB-107 | [Node suite](#browser-replay) · Locate “JB-107 donor inherits only post-event demand and a delay, preserving unmet gas”. | Named assertions complete. |
| Auto-N81 | JB-108 | [Node suite](#browser-replay) · Locate “JB-108 a custom swim uses one clock, with a stationary stop and reversible position”. | Named assertions complete. |
| Auto-N82 | JB-109 | [Node suite](#browser-replay) · Locate “JB-109 direct ascent can miss an actual surface breach, including on a prior dive”. | Named assertions complete. |
| Auto-N83 | JB-109 | [Node suite](#browser-replay) · Locate “JB-109 a failing direct ascent between checkpoints is visible even when the actual leg passes”. | Named assertions complete. |
| Auto-N84 | JB-110 | [Node suite](#browser-replay) · Locate “JB-110 only the validated schedule enters v3 and outstanding copies retain their original owner”. | Named assertions complete. |
| Auto-N85 | JB-113 | [Node suite](#browser-replay) · Locate “JB-113 a second route changes positions and labels without changing the clock, gas or Trinidad links”. | Named assertions complete. |
| Auto-N86 | JB-107 | [Node suite](#browser-replay) · Locate “JB-107 reserve check distinguishes a trace remaining, exact depletion and a deficit”. | Named assertions complete. |
| Auto-N87 | JB-114 | [Node suite](#browser-replay) · Locate “JB-114 same interval gives the same volume in replay at altitude and sea level”. | Named assertions complete. |
| Auto-N88 | JB-115 | [Node suite](#browser-replay) · Locate “JB-115 freshwater AL80 total ballast follows body mass and exposure suit”. | Named assertions complete. |
| Auto-B89 | JB-060 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “JB-060 read a night invitation while the scene is late”. | Named assertions complete. |
| Auto-B90 | JB-060 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “JB-060 missing arrangements stay open and the guest gets only the current codes”. | Named assertions complete. |
| Auto-B91 | JB-060 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “JB-060 a late grid repaints the same landmark without WebGL”. | Named assertions complete. |
| Auto-B92 | JB-158, JB-170 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “Plan 4 JB-158–162 and JB-170 one choice, tools and exits”. | Named assertions complete. |
| Auto-B93 | JB-163, JB-164 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “Plan 4 JB-163 JB-164 real touch steering, release, cancellation and keyboard”. | Named assertions complete. |
| Auto-B94 | JB-166 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “Plan 4 JB-166–169 changing time only drives warning, return and reentry in US”. | Named assertions complete. |
| Auto-B95 | JB-166 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “Plan 4 JB-166–169 changing time only drives warning, return and reentry in SI”. | Named assertions complete. |
| Auto-B96 | JB-166 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “Plan 4 JB-166 missing instrument keeps other destinations available”. | Named assertions complete. |
| Auto-B97 | JB-165 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “Plan 4 JB-165 the pair keeps swimming across map, Free swim and map”. | Named assertions complete. |
| Auto-B98 | JB-171 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “Plan 4 JB-171 Exit clears the landmark and camera while Resume keeps the story”. | Named assertions complete. |
| Auto-B99 | JB-172 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “Plan 4 JB-172 looking up through clear and seasonal water by day and night”. | Named assertions complete. |
| Auto-B100 | JB-173 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “Plan 4 JB-173 direct guest Plan with and without graphics”. | Named assertions complete. |
| Auto-B101 | JB-174 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “Plan 4 JB-174–177 map, guide, About and winter computer”. | Named assertions complete. |
| Auto-B102 | JB-178 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “Plan 4 JB-178–182 ordered places, buddy reader, visibility and temperature by depth”. | Named assertions complete. |
| Auto-B103 | JB-179 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “Plan 4 JB-179 missing water module keeps the guide usable”. | Named assertions complete. |
| Auto-B104 | JB-183, JB-184 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “Plan 4 JB-183 JB-184 greeting, artwork and guest header”. | Named assertions complete. |
| Auto-B105 | JB-186 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “Plan 4 JB-186 metric units change display and preserve lake elevation”. | Named assertions complete. |
| Auto-B106 | JB-187 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “Plan 4 JB-187 delayed copy stays out of guest Plan false”. | Named assertions complete. |
| Auto-B107 | JB-187 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “Plan 4 JB-187 delayed copy stays out of guest Plan true”. | Named assertions complete. |
| Auto-B108 | JB-136, JB-189 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “Plan 4 JB-189 JB-136 packing, park and meeting are distinct in reading order”. | Named assertions complete. |
| Auto-B109 | JB-121, JB-137 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “Plan 4 JB-121 JB-137 emergency card is last and visible offline with current codes”. | Named assertions complete. |
| Auto-B110 | JB-137, JB-184, JB-190 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “Plan 4 JB-190 JB-137 JB-184 welcome site, Plan flag and distinct buddy IDs”. | Named assertions complete. |
| Auto-B111 | JB-190 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “Plan 4 JB-190 no QR vendor still allows Plan”. | Named assertions complete. |
| Auto-B112 | JB-112, JB-191 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “Plan 4 JB-191 JB-112 dive types and units follow the guest proposal”. | Named assertions complete. |
| Auto-B113 | JB-112 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “Plan 4 JB-112 timed stages agree with the supplied metric maximum”. | Named assertions complete. |
| Auto-B114 | JB-064, JB-192 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “Plan 4 JB-192 JB-064 proof matches a fresh guest from the actual shared link”. | Named assertions complete. |
| Auto-B115 | JB-193, JB-194 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “Plan 4 JB-193 JB-194 read a local buddy code, reject other codes and discard stale work”. | Named assertions complete. |
| Auto-B116 | JB-184, JB-190, JB-195 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “Plan 4 JB-184 JB-190 JB-195 share header and reach sunlight in Free swim”. | Named assertions complete. |
| Auto-B117 | JB-196, JB-203 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “Plan 4 JB-196–203 step isolation, limits, review and private cues”. | Named assertions complete. |
| Auto-B118 | JB-004 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “Plan 4 JB-004 new messages return to guest mode and preserve editing behind Pro”. | Named assertions complete. |
| Auto-B119 | JB-197 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “Plan 4 JB-197 removing or resetting an invalid diver preserves validation”. | Named assertions complete. |
| CO-N17 | JB-005 | [Node suite](#browser-replay) · Locate “V01 V02 V05 dated, bounded and explicit fields only”. | Named assertions complete. |
| CO-N19 | JB-012 | [Node suite](#browser-replay) · Locate “V12 conversions retain entered metric, original precision and zero”. | Named assertions complete. |
| CO-N20 | JB-013 | [Node suite](#browser-replay) · Locate “V13 unsupported, truncated, contradictory and incomplete inputs fail as a whole”. | Named assertions complete. |
| CO-N21 | JB-021, JB-025 | [Node suite](#browser-replay) · Locate “V21 V25 Trinidad tile, origin, interpolation and invalid inputs”. | Named assertions complete. |
| CO-N23 | JB-021, JB-025 | [Node suite](#browser-replay) · Locate “V21 V25 visual model contact and sensitivity, independent of the reported dive depth”. | Named assertions complete. |
| CO-N24 | JB-017 | [Node suite](#browser-replay) · Locate “V17 static assets and scripts are local and parse independently”. | Named assertions complete. |
| CO-N25 | JB-030 | [Node suite](#browser-replay) · Locate “V30 road, group pin and distinct wet and dry landmarks agree in world feet”. | Named assertions complete. |
| CO-N26 | JB-030 | [Node suite](#browser-replay) · Locate “V30 inlet follows the shoreline while the pin, point and tree stay fixed”. | Named assertions complete. |
| CO-N27 | JB-032, JB-033 | [Node suite](#browser-replay) · Locate “V32 vegetation has complete colors and stays off roads, parking and trails”. | Named assertions complete. |
| CO-N28 | JB-032, JB-033 | [Node suite](#browser-replay) · Locate “V32 fish size, motion and clearance use world feet”. | Named assertions complete. |
| CO-N32 | JB-012 | [Node suite](#browser-replay) · Locate “V12 V28 displayed decimals can be entered again without changing a stored proposal”. | Named assertions complete. |
| CO-N33 | JB-036 | [Node suite](#browser-replay) · Locate “V36 guide names the expected cameras, seven plates and five optional discoveries”. | Named assertions complete. |
| CO-N34 | JB-033 | [Node suite](#browser-replay) · Locate “V39 all tour voices have neutral alternatives and the sprite contains only pixel data”. | Named assertions complete. |
| CO-N38 | JB-046, JB-181 | [Node suite](#browser-replay) · Locate “V46 scenic lenses and glides clear sampled terrain over changing water”. | Named assertions complete. |
| CO-N52 | JB-017 | [Node suite](#browser-replay) · Locate “V17 changed release resources carry the displayed edition through scene imports”. | Named assertions complete. |
| CO-N76 | JB-112 | [Node suite](#browser-replay) · Locate “JB-112 distinct mixed pressures in US”. | Named assertions complete. |
| CO-N77 | JB-112 | [Node suite](#browser-replay) · Locate “JB-112 distinct mixed pressures in SI”. | Named assertions complete. |
| CO-N78 | JB-110, JB-112 | [Node suite](#browser-replay) · Locate “JB-110 JB-112 converted timed maximum and adjacent stages agree”. | Named assertions complete. |
| CO-N108 | JB-025, JB-144 | [Node suite](#browser-replay) · Locate “JB-025 JB-144 rock fragments stay local and leave open water west of the point”. | Named assertions complete. |
| CO-N109 | JB-021, JB-025, JB-030 | [Node suite](#browser-replay) · Locate “JB-021 JB-025 JB-030 the pool moves the shoreline while the pin and features stay fixed”. | Named assertions complete. |
| CO-N110 | JB-032, JB-205 | [Node suite](#browser-replay) · Locate “JB-032 JB-205 the surface view over the tree looks back toward the South Shore pin”. | Named assertions complete. |
| CO-N111 | JB-030, JB-032 | [Node suite](#browser-replay) · Locate “JB-030 JB-032 the roads, spurs and amenities stay separate from the meeting pin”. | Named assertions complete. |
| CO-N112 | JB-032, JB-144 | [Node suite](#browser-replay) · Locate “JB-032 JB-144 driftwood and spectators sit on the illustrated shore at reference”. | Named assertions complete. |
| CO-N113 | JB-025, JB-030, JB-144 | [Node suite](#browser-replay) · Locate “JB-025 JB-030 JB-144 the moving shoreline stays in the phone frame, including Low”. | Named assertions complete. |
| CO-N114 | JB-025, JB-032 | [Node suite](#browser-replay) · Locate “JB-025 JB-032 underwater shelf is solid and stationary through pool and light changes”. | Named assertions complete. |
| CO-N115 | JB-155 | [Node suite](#browser-replay) · Locate “JB-155 camera clearance agrees with independent rays over lips, open water and the free swim route”. | Named assertions complete. |
| CO-N116 | JB-155, JB-163 | [Node suite](#browser-replay) · Locate “JB-155 JB-163 a surfaced swimmer stops before a dry overhang and can still descend”. | Named assertions complete. |
| CO-N117 | JB-155, JB-163 | [Node suite](#browser-replay) · Locate “JB-155 JB-163 from the Shale shelf a guest can surface, steer toward the point and descend again”. | Named assertions complete. |
| CO-N118 | JB-144, JB-181 | [Node suite](#browser-replay) · Locate “JB-144 JB-181 turn the page before revealing the walleye and respect the point at high water”. | Named assertions complete. |
| CO-N130 | JB-136, JB-190 | [Node suite](#browser-replay) · Locate “JB-136 JB-190 the fixed lake pin and the independently scanned MySSI site identify South Shore”. | Named assertions complete. |
| CO-N131 | JB-021, JB-068 | [Node suite](#browser-replay) · Locate “JB-021 JB-068 compare station pressure and both example profiles with independent controls”. | Named assertions complete. |
| CO-N132 | JB-054, JB-188 | [Node suite](#browser-replay) · Locate “JB-054 JB-188 a retired or foreign lake cannot adopt Trinidad geography through a shared goal”. | Named assertions complete. |
| CO-N133 | JB-053, JB-110 | [Node suite](#browser-replay) · Locate “JB-053 JB-110 a stale timed itinerary cannot supply foreign labels”. | Named assertions complete. |
| CO-N134 | JB-079, JB-108 | [Node suite](#browser-replay) · Locate “JB-079 JB-108 replay advances north to the right, east down and stays within the drawing”. | Named assertions complete. |
| CO-O1 | JB-017 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “V17 interrupted core download leaves the static guide and no fake edition”. | Named assertions complete. |
| CO-O2 | JB-017 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “V17 V20 scripts off, static guide”. | Named assertions complete. |
| CO-O3 | JB-032, JB-033 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “V32 V33 rock garden wildlife and underwater motion on a reduced-motion phone”. | Named assertions complete. |
| CO-O4 | JB-036 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “V36 spotter on a phone changes the rendered view and preserves the proposal”. | Named assertions complete. |
| CO-O5 | JB-180, JB-037 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “V37 JB-180 keyboard reading with no graphics and no autoplay”. | Named assertions complete. |
| CO-O6 | JB-036 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “V36 missing field script leaves tour and rehearsal available”. | Named assertions complete. |
| CO-O7 | JB-036 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “V36 missing artwork leaves the camera story and clues readable”. | Named assertions complete. |
| CO-O8 | JB-033 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “V39 wave changes visible pixels only when motion is allowed”. | Named assertions complete. |
| CO-O9 | JB-181, JB-046 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “V46 JB-181 one snag reveal with no identification gate”. | Named assertions complete. |
| CO-O10 | JB-046, JB-181 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “V46 keyboard reveal, sound off on exit, invitation interruption and context loss”. | Named assertions complete. |
| CO-O11 | JB-046, JB-181 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “V46 active glide, reduced motion interruption and a missing journey”. | Named assertions complete. |
| CO-O12 | JB-046, JB-181 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “V46 inspect the buddy pair at the inlet and return to a zoomed map after a short screen trip”. | Named assertions complete. |
| CO-O13 | JB-046, JB-181 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “V46 missing diver sheet keeps the plain pair and story”. | Named assertions complete. |
| CO-O15 | JB-G1, JB-G3, JB-149 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “JB-G1 G2 G3 adventure, reveal and exact reduced-motion detour on a phone”. | Named assertions complete. |
| CO-O16 | JB-150 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “JB-G9 quiet start, playback and exit in landscape”. | Named assertions complete. |
| CO-O17 | JB-150 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “JB-G9 shore loops stop underwater while individual cues and the return still play”. | Named assertions complete. |
| CO-O18 | JB-L3 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “JB-G9 cylinders stay fixed and both white stripes keep their direction through the kick”. | Named assertions complete. |
| CO-O19 | JB-G3 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “JB-G9 rendered catfish movement and snag orbit without foreground effects”. | Named assertions complete. |
| CO-O20 | JB-043, JB-149 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “JB-G9 text adventure keeps the reveal in order and the exit in reach”. | Named assertions complete. |
| CO-O21 | JB-149, JB-153 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “JB-G9 both buddies wait for the guest at each check-in”. | Named assertions complete. |
| CO-O22 | JB-149, JB-153 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “JB-G9 the guest follows moving fins, returns OK and sees a held Stop”. | Named assertions complete. |
| CO-O23 | JB-043 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “JB-G9 Stop with late diver art”. | Named assertions complete. |
| CO-O24 | JB-043 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “JB-G9 Stop with missing diver art”. | Named assertions complete. |
| CO-O25 | JB-G10 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “JB-G10 the opening holds and the guest carries the light for the entire dive”. | Named assertions complete. |
| CO-O26 | JB-G11 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “JB-G11 compass stays with the camera, through Back, Free Swim, rotation and exit”. | Named assertions complete. |
| CO-O27 | JB-G11 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “JB-G11 a missing compass leaves the 3D dive available”. | Named assertions complete. |
| CO-O28 | JB-G11 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “JB-G11 losing the underwater view clears the last readings from the text guide”. | Named assertions complete. |
| CO-O30 | JB-L1 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “JB-L1 seasonal water changes in place, keeps the invitation and resets on arrival”. | Named assertions complete. |
| CO-O31 | JB-L2, JB-L3 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “JB-L2 JB-L3 the guest points beside Bubbles, then turns to join two lit buddies”. | Named assertions complete. |
| CO-O32 | JB-L2 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “JB-L2 the moving light crosses a fixed beam and draws two visible circles”. | Named assertions complete. |
| CO-O33 | JB-L1 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “JB-L1 local month and metric layer values survive changes of preview”. | Named assertions complete. |
| CO-O34 | JB-L7 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “JB-L7 adjacent destinations use Back and put parking above Bubbles”. | Named assertions complete. |
| CO-O35 | JB-059 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “JB-059 return from a field page and a hidden landmark, then measure with keys”. | Named assertions complete. |
| CO-O39 | JB-067 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “JB-067 the story pauses at fifteen feet and resumes at the same stop”. | Named assertions complete. |
| CO-O40 | JB-068, JB-069 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “JB-068 JB-069 fixed examples change together without changing a proposal”. | Named assertions complete. |
| CO-O41 | JB-116, JB-117, JB-166 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “JB-116 JB-117 JB-166 phone ruler, Pro handoff and guest exposure”. | Named assertions complete. |
| CO-O42 | JB-117, JB-119 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “JB-117 JB-119 a boat tap, hidden boat, interrupted hold and discarded picks”. | Named assertions complete. |
| CO-O57 | JB-185 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “Plan 4 JB-185 Lake water visibility changes the same view in Free swim”. | Named assertions complete. |
| CO-O58 | JB-187 | [Outing filter](../../tests/qa-browser/outing.cjs) · Locate “Plan 4 JB-187 one editable plan, briefing, preview and guest return”. | Named assertions complete. |
| CO-S1 | JB-025, JB-030, JB-032, JB-059, JB-144, JB-205, JB-L6 | [Shore](../../tests/qa-browser/shore.cjs) · Locate “JB-025 JB-030 JB-032 JB-059 JB-144 JB-205 JB-L6 five viewpoints, layers and return on a small phone”. | Named assertions complete. |
| CO-S2 | JB-025, JB-059, JB-116, JB-117 | [Shore](../../tests/qa-browser/shore.cjs) · Locate “JB-025 JB-059 JB-116 JB-117 touch and right-click wait for a fresh, unobscured bed choice”. | Named assertions complete. |
| CO-S3 | JB-004, JB-060, JB-126 | [Shore](../../tests/qa-browser/shore.cjs) · Locate “JB-004 JB-060 JB-126 held shelves recover after a new meeting”. | Named assertions complete. |
| CO-S4 | JB-004, JB-060, JB-126 | [Shore](../../tests/qa-browser/shore.cjs) · Locate “JB-004 JB-060 JB-126 held shelves fail after a new meeting”. | Named assertions complete. |
| CO-S5 | JB-054, JB-188 | [Shore](../../tests/qa-browser/shore.cjs) · Locate “JB-054 JB-188 a partial update can retry once before the guide opens”. | Named assertions complete. |
| CO-T1 | JB-064, JB-136, JB-190 | [Trinidad](../../tests/qa-browser/trinidad.cjs) · Locate “JB-064 JB-136 JB-190 a fresh recipient sees the same map, pin, units and proposal as Review”. | Named assertions complete. |
| CO-T2 | JB-053, JB-060 | [Trinidad](../../tests/qa-browser/trinidad.cjs) · Locate “JB-053 JB-060 a delayed basin never leaves a cached shoreline from a partial grid”. | Named assertions complete. |
| CO-T3 | JB-017, JB-060 | [Trinidad](../../tests/qa-browser/trinidad.cjs) · Locate “JB-017 JB-060 absent basin keeps the written plan”. | Named assertions complete. |
| CO-T4 | JB-017, JB-060 | [Trinidad](../../tests/qa-browser/trinidad.cjs) · Locate “JB-017 JB-060 corrupt basin keeps the written plan”. | Named assertions complete. |
| CO-T5 | JB-054, JB-110 | [Trinidad](../../tests/qa-browser/trinidad.cjs) · Locate “JB-054 JB-110 mixed timing reader, restored false”. | Named assertions complete. |
| CO-T6 | JB-054, JB-110 | [Trinidad](../../tests/qa-browser/trinidad.cjs) · Locate “JB-054 JB-110 mixed timing reader, restored true”. | Named assertions complete. |
| CO-T7 | JB-144, JB-181 | [Trinidad](../../tests/qa-browser/trinidad.cjs) · Locate “JB-144 JB-181 the moving shoreline changes both tours and spoken descriptions”. | Named assertions complete. |
| CO-T8 | JB-144, JB-181 | [Trinidad](../../tests/qa-browser/trinidad.cjs) · Locate “JB-144 JB-181 the pin can be underwater while the point remains visible”. | Named assertions complete. |
| CO-C1 | JB-062, JB-200 | [Critical](../../tests/qa-browser/critical.cjs) · Locate “JB-062 JB-200 remove Diver 1”. | Named assertions complete. |
| CO-C2 | JB-062, JB-200 | [Critical](../../tests/qa-browser/critical.cjs) · Locate “JB-062 JB-200 remove Diver 2”. | Named assertions complete. |
| CO-C3 | JB-200 | [Critical](../../tests/qa-browser/critical.cjs) · Locate “JB-200 projected pressures agree with both boundaries”. | Named assertions complete. |
| CO-C4 | JB-112 | [Critical](../../tests/qa-browser/critical.cjs) · Locate “JB-112 outbound and turn depths remain ordered on SI → US → SI”. | Named assertions complete. |
| CO-C5 | JB-056, JB-126 | [Critical](../../tests/qa-browser/critical.cjs) · Locate “JB-056 JB-126 two organizers, locks false”. | Named assertions complete. |
| CO-C6 | JB-056, JB-126 | [Critical](../../tests/qa-browser/critical.cjs) · Locate “JB-056 JB-126 two organizers, locks true”. | Named assertions complete. |
| CO-C7 | JB-012, JB-112 | [Critical](../../tests/qa-browser/critical.cjs) · Locate “JB-012 JB-112 adding a close reserve after switching from SI”. | Named assertions complete. |
| CO-C8 | JB-012, JB-112 | [Critical](../../tests/qa-browser/critical.cjs) · Locate “JB-012 JB-112 adding a close reserve after switching from US”. | Named assertions complete. |
| CO-C9 | JB-197 | [Critical](../../tests/qa-browser/critical.cjs) · Locate “JB-197 the focused row identifies its error on a small screen”. | Named assertions complete. |
| CO-C10 | JB-197 | [Critical](../../tests/qa-browser/critical.cjs) · Locate “JB-197 cancel and confirm reset with error 999”. | Named assertions complete. |
| CO-C11 | JB-197 | [Critical](../../tests/qa-browser/critical.cjs) · Locate “JB-197 cancel and confirm reset with error 100”. | Named assertions complete. |
| CO-L01 | JB-206 | [Grid and extent](../../tests/reservoir.test.cjs) · Locate “JB-206 the entire lake, group pin, dam and both banks fit the opening frame”. | Named assertions complete. |
| CO-L02 | JB-206 | [Grid and extent](../../tests/reservoir.test.cjs) · Locate “JB-206 panning and zoom anchors stay registered across flat and tilted headings”. | Named assertions complete. |
| CO-L03 | JB-206 | [Grid and extent](../../tests/reservoir.test.cjs) · Locate “JB-206 reviewed aerial dates, images and USGS land grid remain paired”. | Named assertions complete. |
| CO-L04 | JB-021, JB-206 | [Grid and extent](../../tests/reservoir.test.cjs) · Locate “JB-021 JB-206 local simulation cannot exceed whole-reservoir area or storage”. | Named assertions complete. |
| CO-L05 | JB-206, JB-159 | [Lake](../../tests/qa-browser/lake.cjs) · Locate “JB-206 JB-159 Explore opens the entire lake and returns to the same local level and draft”. | Named assertions complete. |
| CO-L06 | JB-206, JB-059 | [Lake](../../tests/qa-browser/lake.cjs) · Locate “JB-206 JB-059 a small phone can reach every place, hide labels and use touch and keys”. | Named assertions complete. |
| CO-L07 | JB-206 | [Lake](../../tests/qa-browser/lake.cjs) · Locate “JB-206 the tilted view follows the chosen spot, heading and date, then survives graphics loss”. | Named assertions complete. |
| CO-L08 | JB-206 | [Lake](../../tests/qa-browser/lake.cjs) · Locate “JB-206 a late aerial success never replaces the newer photo, heading or location”. | Named assertions complete. |
| CO-L09 | JB-206 | [Lake](../../tests/qa-browser/lake.cjs) · Locate “JB-206 a late aerial failure never replaces the newer photo, heading or location”. | Named assertions complete. |
| CO-L10 | JB-206 | [Lake](../../tests/qa-browser/lake.cjs) · Locate “JB-206 missing files keep the descriptions and allow in-place recovery”. | Named assertions complete. |
| CO-L11 | JB-055, JB-188, JB-191, JB-206 | [Lake](../../tests/qa-browser/lake.cjs) · Locate “JB-055 JB-188 JB-191 JB-206 new invitations, damaged links and Adventure take priority over an open photo”. | Named assertions complete. |
| CO-L12 | JB-206 | [Lake](../../tests/qa-browser/lake.cjs) · Locate “JB-206 metric units, the area key and focus stay local to a single visit”. | Named assertions complete. |
| CO-L13 | JB-206 | [Lake](../../tests/qa-browser/lake.cjs) · Locate “JB-206 lost local graphics and no 32-bit indices leave a working aerial and a visible return”. | Named assertions complete. |
| CO-L14 | JB-206 | [Lake](../../tests/qa-browser/lake.cjs) · Locate “JB-206 delayed 3D startup cannot destroy a map opened from the written guide”. | Named assertions complete. |
| CO-L15 | JB-206 | [Lake](../../tests/qa-browser/lake.cjs) · Locate “JB-206 real drags, two-finger pinch, cancellation and a failed switch retain a usable photo”. | Named assertions complete. |
| CO-L16 | JB-188 | [Lake](../../tests/qa-browser/lake.cjs) · Locate “JB-188 a controller and reader without goal labels can use the current guide”. | Named assertions complete. |
| CO-L17 | JB-021, JB-025 | [Grid and extent](../../tests/reservoir.test.cjs) · Locate “JB-021 JB-025 local area gains fit the reservoir between water levels”. | Named assertions complete. |
| CO-L18 | JB-021, JB-025 | [Grid and extent](../../tests/reservoir.test.cjs) · Locate “JB-021 JB-025 the western shelf extends farther than the eastern break”. | Named assertions complete. |
| CO-L19 | JB-021, JB-025 | [Grid and extent](../../tests/reservoir.test.cjs) · Locate “JB-021 JB-025 both banks follow the dated shorelines and the low island separates”. | Named assertions complete. |
| CO-L20 | JB-021, JB-025 | [Grid and extent](../../tests/reservoir.test.cjs) · Locate “JB-021 JB-025 dry USGS nodes survive the underwater reconstruction”. | Named assertions complete. |
| CO-S6 | JB-025, JB-060, JB-188 | [Shore](../../tests/qa-browser/shore.cjs) · Locate “JB-025 JB-060 JB-188 an older terrain reader cannot repaint a new swim”. | Named assertions complete. |
| CO-R1 | JB-078, JB-079 | [Outing](../../tests/qa-browser/outing.cjs) · Locate “JB-078 JB-079 cove position and both gauges run from one surface-to-surface clock”. | Named assertions complete. |
| CO-R2 | JB-080 | [Outing](../../tests/qa-browser/outing.cjs) · Locate “JB-080 only team replay can take draft time and only by request”. | Named assertions complete. |
| CO-P1 | JB-021, JB-207 | [Grid and extent](../../tests/reservoir.test.cjs) · Locate “JB-207 the modeled channel descends toward the dam and ends at its crest”. | Named assertions complete. |
| CO-P2 | JB-021, JB-207 | [Grid and extent](../../tests/reservoir.test.cjs) · Locate “JB-207 both drawing ranges close their seams and fit lake-wide area and storage”. | Named assertions complete. |
| CO-P3 | JB-078, JB-079, JB-207 | [Grid and extent](../../tests/reservoir.test.cjs) · Locate “JB-207 both 30-minute examples stay above the illustrated bed, including after the hold”. | Named assertions complete. |
| CO-P4 | JB-025, JB-206, JB-207 | [Lake](../../tests/qa-browser/lake.cjs) · Locate “JB-207 the phone lake link uses the Explore camera, guide and compass, including after rotation”. | Named assertions complete. |
| CO-P5 | JB-206, JB-207 | [Lake](../../tests/qa-browser/lake.cjs) · Locate “JB-207 a wide-map hold cannot start a local ruler and zooming away keeps completed legs”. | Named assertions complete. |
| CO-P6 | JB-G1, JB-207 | [Outing](../../tests/qa-browser/outing.cjs) · Locate “Plan 4 JB-G1 JB-207 long and damaged invitations keep all three choices within reach”. | Named assertions complete. |
| CO-P7 | JB-079 | [Outing](../../tests/qa-browser/outing.cjs) · Locate “JB-079 late relief preserves running position and cove playback moves the visible marker”. | Named assertions complete. |
| CO-P8 | JB-054, JB-055 | [Trinidad](../../tests/qa-browser/trinidad.cjs) · Locate “JB-054 JB-055 timed invitation loses the schedule script, restored false”. | Named assertions complete. |
| CO-P9 | JB-054, JB-055 | [Trinidad](../../tests/qa-browser/trinidad.cjs) · Locate “JB-054 JB-055 timed invitation loses the schedule script, restored true”. | Named assertions complete. |
| Y01 | JB-062, JB-197, JB-200 | Remove first and middle rows separately. Use duplicate private names, different rates and X01 arithmetic. Check success, empty and invalid rates, gas failure, recovery, new row and reset. At 320×568 check the alert bounds and input description. | Each surviving number retains its own pressures, error and recovery. Cancel preserves an error. Confirm clears it. |
| Y02 | JB-012, JB-200 | Use X02 and X16. Compare displayed pressures to the independent volume calculation. Raise each threshold by 0.01 bar separately, then restore. | Both displayed values meet the passing thresholds. Each raised limit fails. |
| Y03 | JB-110, JB-112 | Check outbound and turn depths separately in X03 through two unit switches. Set outbound and stop depths one and two micrometres below a 44 ft maximum in a second fixture. Compare raw stage order and elapsed times. | Preserve the order and time of every stage, including repeated depths and the stop. |
| Y04 | JB-012, JB-112 | Use both X04 pairs. Compare guest and Outing.describe decimal strings as scaled integers. Enter the adjacent reserve with depth unfinished. Restore depth, switch twice, type the equal turn, then correct. | Keep positive gaps distinct and reject explicitly equal pressures. |
| Y05 | JB-005, JB-027, JB-056, JB-126 | Use two live pages with a shared deferred sink. Disable Web Locks, check both selections and Escape. With locks, deny the first write while the second is busy. Edit A, retry B and open B in a separate context. | Zero automatic writes without exclusion. Busy cannot queue. No earlier selection or private marker may follow the recipient. |
| Y06 | JB-197, JB-198, JB-199, JB-200 | Run [clearance cases](../../tests/clearance.test.cjs) with missing fields, 60 ft and 18.288 m, the next millionth, timed excess, the 41 minute exposure, a failing timed ascent and distinct cylinders. | Missing inputs block. Exact depth passes on the short example. Over-limit, insufficient turn gas and reserve use fail. |
| Y07 | JB-004, JB-187 | Run the JB-004 and JB-187 message and backtracking cases in the [outing suite](../../tests/qa-browser/outing.cjs). Check 39 ft in proof, edit to 41 and receive Bay A while retaining a different private meeting. | Incoming guest view hides the earlier work. Return to Pro restores the separate editor. |
| Y08 | JB-196, JB-201 | Run the JB-196–203 step isolation case. Start briefing with the example, then edit each step, try 60 ft violations and compare the checked meeting with the cards. | One guest step at a time. Block over-limit plans. Show the checked dive or unchanged example. |
| Y09 | JB-160, JB-185, JB-191 | Run the outing guide, Lake water visibility and day and night type cases. Close the guide and inspect the dock. Adjust visibility at the same tree. Open each type. | No selected tool after close. Visibility changes the rendered scene. Type explanations open. |
| Y10 | JB-188 | Run [delivery](../../tests/qa-browser/delivery.cjs) against the staged site. Compare the Next meeting address against the codec and inspect the manifest. Open the separate Example shop fixture. Use Y05 to open the actual Shop B writer output as a guest. | Read a current writer link at the root without any legacy route. |

## Validation cases

| Case | Scenario | Participant and setting | Task | Observable success |
| --- | --- | --- | --- | --- |
| V1 | S1 | Instructor and independent recipients in real message clients | Send the ordinary address then create two scheduled outings from scratch. Reopen A, B, A. | Each recipient identifies the right group and time and knows to check changes with the organizer. |
| V2 | S2 | Unprimed guest and facilitator on a phone | Open the class address without coaching. Ask a returning Pueblo or Blue Hole guest to open the site code and find all three destinations. Then use a separate invitation. | Identify a discovery, the meeting and the lake pin independently. Allow the guest to decline. |
| V3 | S3 | New visitor with touch or keyboard | Exit and resume Adventure. Find both shores, the river arm and dam. Pan away from the dam and return to South Shore. Compare two photos at the pin. Return to the model, inspect five shore angles and examine two seasons. Swim, stop and exit. | Distinguish the meeting, pin and point, then explain which views show real photographs. Explain the position, the reading being shown and whose computer it is. |
| V4 | S4 | Guide and independent guest on separate devices | Prepare a dive, correct an earlier step, include only agreed details and open the sent link. | Read back the same quantities and meeting, with no equipment or private prompts in the guest copy. |
| V5 | S5 | Guide with evaluator and listeners at the staging area | Interrupt and resume both decks, check the final reminder and debrief a changed outcome. | Speak the correct current facts, keep grading private, account for the group and preserve the equipment hold. |
| V6 | S6 | Guest using assistive technology with intermittent reception | Lose a photo, graphics or service after entry. Read a warning and recover a place, find emergency information without placing calls, then reopen the original message. | Distinguish damaged input from the example. Read loaded contacts and recover on reconnect. |
| V7 | S7 | Qualified local and numerical reviewers | Compare the five views with independent field observations. Distinguish gauge readings and reservoir-wide estimates from underwater depths. Trace one elevation, time, pressure and projected limit to a source with independently agreed tolerances. | Identify uncertainties and reject unsupported operational conclusions. |
| V8 | S8 | Maintainer with isolated test profiles | Compare clean and returning visits to Whole lake. Check current and damaged invitations. Exercise mixed editions off site. After publication check the hosted paths against the package. | Demonstrate build identity, working entry and the prior verified tree without touching live data. |

## Results and evidence

| Result ID | Case | Method and entry point | Target, revision and environment | Expected | Observed | Result | Evidence, limits and next check |
| --- | --- | --- | --- | --- | --- | --- | --- |
| JB-R-004 | JB-T-004 | Full scope | Trinidad 4 | See JB-T-004. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-004. |
| JB-R-005 | JB-T-005 | Full scope | Trinidad 4 | See JB-T-005. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-005. |
| JB-R-006 | JB-T-006 | Full scope | Trinidad 4 | See JB-T-006. | Full exercise unconfirmed. | not-run | Run JB-T-006 before relying on this individual claim. |
| JB-R-007 | JB-T-007 | Full scope | Trinidad 4 | See JB-T-007. | Full exercise unconfirmed. | not-run | Run JB-T-007 before relying on this individual claim. |
| JB-R-008 | JB-T-008 | Full scope | Trinidad 4 | See JB-T-008. | Full exercise unconfirmed. | not-run | Run JB-T-008 before relying on this individual claim. |
| JB-R-009 | JB-T-009 | Full scope | Trinidad 4 | See JB-T-009. | Full exercise unconfirmed. | not-run | Run JB-T-009 before relying on this individual claim. |
| JB-R-010 | JB-T-010 | Full scope | Trinidad 4 | See JB-T-010. | Full exercise unconfirmed. | not-run | Run JB-T-010 before relying on this individual claim. |
| JB-R-011 | JB-T-011 | Full scope | Trinidad 4 | See JB-T-011. | Full exercise unconfirmed. | not-run | Run JB-T-011 before relying on this individual claim. |
| JB-R-012 | JB-T-012 | Full scope | Trinidad 4 | See JB-T-012. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-012. |
| JB-R-013 | JB-T-013 | Full scope | Trinidad 4 | See JB-T-013. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-013. |
| JB-R-014 | JB-T-014 | Full scope | Trinidad 4 | See JB-T-014. | Full exercise unconfirmed. | not-run | Run JB-T-014 before relying on this individual claim. |
| JB-R-015 | JB-T-015 | Full scope | Trinidad 4 | See JB-T-015. | Full exercise unconfirmed. | not-run | Run JB-T-015 before relying on this individual claim. |
| JB-R-017 | JB-T-017 | Full scope | Trinidad 4 | See JB-T-017. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-017. |
| JB-R-018 | JB-T-018 | Full scope | Trinidad 4 | See JB-T-018. | Full exercise unconfirmed. | not-run | Run JB-T-018 before relying on this individual claim. |
| JB-R-019 | JB-T-019 | Full scope | Trinidad 4 | See JB-T-019. | Full exercise unconfirmed. | not-run | Run JB-T-019 before relying on this individual claim. |
| JB-R-020 | JB-T-020 | Full scope | Trinidad 4 | See JB-T-020. | Full exercise unconfirmed. | not-run | Run JB-T-020 before relying on this individual claim. |
| JB-R-021 | JB-T-021 | Full scope | Trinidad 4 | See JB-T-021. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-021. |
| JB-R-022 | JB-T-022 | Full scope | Trinidad 4 | See JB-T-022. | Full exercise unconfirmed. | not-run | Run JB-T-022 before relying on this individual claim. |
| JB-R-023 | JB-T-023 | Full scope | Trinidad 4 | See JB-T-023. | Full exercise unconfirmed. | not-run | Run JB-T-023 before relying on this individual claim. |
| JB-R-024 | JB-T-024 | Full scope | Trinidad 4 | See JB-T-024. | Full exercise unconfirmed. | not-run | Run JB-T-024 before relying on this individual claim. |
| JB-R-025 | JB-T-025 | Full scope | Trinidad 4 | See JB-T-025. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-025. |
| JB-R-026 | JB-T-026 | Full scope | Trinidad 4 | See JB-T-026. | Full exercise unconfirmed. | not-run | Run JB-T-026 before relying on this individual claim. |
| JB-R-027 | JB-T-027 | Full scope | Trinidad 4 | See JB-T-027. | Full exercise unconfirmed. | not-run | Run JB-T-027 before relying on this individual claim. |
| JB-R-028 | JB-T-028 | Full scope | Trinidad 4 | See JB-T-028. | Full exercise unconfirmed. | not-run | Run JB-T-028 before relying on this individual claim. |
| JB-R-030 | JB-T-030 | Full scope | Trinidad 4 | See JB-T-030. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-030. |
| JB-R-031 | JB-T-031 | Full scope | Trinidad 4 | See JB-T-031. | Full exercise unconfirmed. | not-run | Run JB-T-031 before relying on this individual claim. |
| JB-R-032 | JB-T-032 | Full scope | Trinidad 4 | See JB-T-032. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-032. |
| JB-R-033 | JB-T-033 | Full scope | Trinidad 4 | See JB-T-033. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-033. |
| JB-R-036 | JB-T-036 | Full scope | Trinidad 4 | See JB-T-036. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-036. |
| JB-R-037 | JB-T-037 | Full scope | Trinidad 4 | See JB-T-037. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-037. |
| JB-R-039 | JB-T-039 | Full scope | Trinidad 4 | See JB-T-039. | Full exercise unconfirmed. | not-run | Run JB-T-039 before relying on this individual claim. |
| JB-R-040 | JB-T-040 | Full scope | Trinidad 4 | See JB-T-040. | Full exercise unconfirmed. | not-run | Run JB-T-040 before relying on this individual claim. |
| JB-R-041 | JB-T-041 | Full scope | Trinidad 4 | See JB-T-041. | Full exercise unconfirmed. | not-run | Run JB-T-041 before relying on this individual claim. |
| JB-R-042 | JB-T-042 | Full scope | Trinidad 4 | See JB-T-042. | Full exercise unconfirmed. | not-run | Run JB-T-042 before relying on this individual claim. |
| JB-R-043 | JB-T-043 | Full scope | Trinidad 4 | See JB-T-043. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-043. |
| JB-R-153 | JB-T-153 | Full scope | Trinidad 4 | See JB-T-153. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-153. |
| JB-R-154 | JB-T-154 | Full scope | Trinidad 4 | See JB-T-154. | Full exercise unconfirmed. | not-run | Run JB-T-154 before relying on this individual claim. |
| JB-R-045 | JB-T-045 | Full scope | Trinidad 4 | See JB-T-045. | Full exercise unconfirmed. | not-run | Run JB-T-045 before relying on this individual claim. |
| JB-R-046 | JB-T-046 | Full scope | Trinidad 4 | See JB-T-046. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-046. |
| JB-R-047 | JB-T-047 | Full scope | Trinidad 4 | See JB-T-047. | Full exercise unconfirmed. | not-run | Run JB-T-047 before relying on this individual claim. |
| JB-R-051 | JB-T-051 | Full scope | Trinidad 4 | See JB-T-051. | Full exercise unconfirmed. | not-run | Run JB-T-051 before relying on this individual claim. |
| JB-R-147 | JB-T-147 | Full scope | Trinidad 4 | See JB-T-147. | Full exercise unconfirmed. | not-run | Run JB-T-147 before relying on this individual claim. |
| JB-R-053 | JB-T-053 | Full scope | Trinidad 4 | See JB-T-053. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-053. |
| JB-R-054 | JB-T-054 | Full scope | Trinidad 4 | See JB-T-054. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-054. |
| JB-R-055 | JB-T-055 | Full scope | Trinidad 4 | See JB-T-055. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-055. |
| JB-R-056 | JB-T-056 | Full scope | Trinidad 4 | See JB-T-056. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-056. |
| JB-R-057 | JB-T-057 | Full scope | Trinidad 4 | See JB-T-057. | Full exercise unconfirmed. | not-run | Run JB-T-057 before relying on this individual claim. |
| JB-R-058 | JB-T-058 | Full scope | Trinidad 4 | See JB-T-058. | Full exercise unconfirmed. | not-run | Run JB-T-058 before relying on this individual claim. |
| JB-R-059 | JB-T-059 | Full scope | Trinidad 4 | See JB-T-059. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-059. |
| JB-R-060 | JB-T-060 | Full scope | Trinidad 4 | See JB-T-060. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-060. |
| JB-R-061 | JB-T-061 | Full scope | Trinidad 4 | See JB-T-061. | Full exercise unconfirmed. | not-run | Run JB-T-061 before relying on this individual claim. |
| JB-R-062 | JB-T-062 | Full scope | Trinidad 4 | See JB-T-062. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-062. |
| JB-R-063 | JB-T-063 | Full scope | Trinidad 4 | See JB-T-063. | Full exercise unconfirmed. | not-run | Run JB-T-063 before relying on this individual claim. |
| JB-R-064 | JB-T-064 | Full scope | Trinidad 4 | See JB-T-064. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-064. |
| JB-R-065 | JB-T-065 | Full scope | Trinidad 4 | See JB-T-065. | Full exercise unconfirmed. | not-run | Run JB-T-065 before relying on this individual claim. |
| JB-R-067 | JB-T-067 | Full scope | Trinidad 4 | See JB-T-067. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-067. |
| JB-R-068 | JB-T-068 | Full scope | Trinidad 4 | See JB-T-068. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-068. |
| JB-R-069 | JB-T-069 | Full scope | Trinidad 4 | See JB-T-069. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-069. |
| JB-R-070 | JB-T-070 | Full scope | Trinidad 4 | See JB-T-070. | Full exercise unconfirmed. | not-run | Run JB-T-070 before relying on this individual claim. |
| JB-R-071 | JB-T-071 | Full scope | Trinidad 4 | See JB-T-071. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-071. |
| JB-R-072 | JB-T-072 | Full scope | Trinidad 4 | See JB-T-072. | Full exercise unconfirmed. | not-run | Run JB-T-072 before relying on this individual claim. |
| JB-R-074 | JB-T-074 | Full scope | Trinidad 4 | See JB-T-074. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-074. |
| JB-R-075 | JB-T-075 | Full scope | Trinidad 4 | See JB-T-075. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-075. |
| JB-R-076 | JB-T-076 | Full scope | Trinidad 4 | See JB-T-076. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-076. |
| JB-R-077 | JB-T-077 | Full scope | Trinidad 4 | See JB-T-077. | Full exercise unconfirmed. | not-run | Run JB-T-077 before relying on this individual claim. |
| JB-R-078 | JB-T-078 | Full scope | Trinidad 4 | See JB-T-078. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-078. |
| JB-R-079 | JB-T-079 | Full scope | Trinidad 4 | See JB-T-079. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-079. |
| JB-R-080 | JB-T-080 | Full scope | Trinidad 4 | See JB-T-080. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-080. |
| JB-R-141 | JB-T-141 | Full scope | Trinidad 4 | See JB-T-141. | Full exercise unconfirmed. | not-run | Run JB-T-141 before relying on this individual claim. |
| JB-R-142 | JB-T-142 | Full scope | Trinidad 4 | See JB-T-142. | Full exercise unconfirmed. | not-run | Run JB-T-142 before relying on this individual claim. |
| JB-R-083 | JB-T-083 | Full scope | Trinidad 4 | See JB-T-083. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-083. |
| JB-R-084 | JB-T-084 | Full scope | Trinidad 4 | See JB-T-084. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-084. |
| JB-R-085 | JB-T-085 | Full scope | Trinidad 4 | See JB-T-085. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-085. |
| JB-R-151 | JB-T-151 | Full scope | Trinidad 4 | See JB-T-151. | Full exercise unconfirmed. | not-run | Run JB-T-151 before relying on this individual claim. |
| JB-R-152 | JB-T-152 | Full scope | Trinidad 4 | See JB-T-152. | Full exercise unconfirmed. | not-run | Run JB-T-152 before relying on this individual claim. |
| JB-R-087 | JB-T-087 | Full scope | Trinidad 4 | See JB-T-087. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-087. |
| JB-R-088 | JB-T-088 | Full scope | Trinidad 4 | See JB-T-088. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-088. |
| JB-R-089 | JB-T-089 | Full scope | Trinidad 4 | See JB-T-089. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-089. |
| JB-R-090 | JB-T-090 | Full scope | Trinidad 4 | See JB-T-090. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-090. |
| JB-R-091 | JB-T-091 | Full scope | Trinidad 4 | See JB-T-091. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-091. |
| JB-R-092 | JB-T-092 | Full scope | Trinidad 4 | See JB-T-092. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-092. |
| JB-R-093 | JB-T-093 | Full scope | Trinidad 4 | See JB-T-093. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-093. |
| JB-R-094 | JB-T-094 | Full scope | Trinidad 4 | See JB-T-094. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-094. |
| JB-R-095 | JB-T-095 | Full scope | Trinidad 4 | See JB-T-095. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-095. |
| JB-R-096 | JB-T-096 | Full scope | Trinidad 4 | See JB-T-096. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-096. |
| JB-R-097 | JB-T-097 | Full scope | Trinidad 4 | See JB-T-097. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-097. |
| JB-R-098 | JB-T-098 | Full scope | Trinidad 4 | See JB-T-098. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-098. |
| JB-R-099 | JB-T-099 | Full scope | Trinidad 4 | See JB-T-099. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-099. |
| JB-R-100 | JB-T-100 | Full scope | Trinidad 4 | See JB-T-100. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-100. |
| JB-R-101 | JB-T-101 | Full scope | Trinidad 4 | See JB-T-101. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-101. |
| JB-R-102 | JB-T-102 | Full scope | Trinidad 4 | See JB-T-102. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-102. |
| JB-R-103 | JB-T-103 | Full scope | Trinidad 4 | See JB-T-103. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-103. |
| JB-R-143 | JB-T-143 | Full scope | Trinidad 4 | See JB-T-143. | Full exercise unconfirmed. | not-run | Run JB-T-143 before relying on this individual claim. |
| JB-R-105 | JB-T-105 | Full scope | Trinidad 4 | See JB-T-105. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-105. |
| JB-R-146 | JB-T-146 | Full scope | Trinidad 4 | See JB-T-146. | Full exercise unconfirmed. | not-run | Run JB-T-146 before relying on this individual claim. |
| JB-R-107 | JB-T-107 | Full scope | Trinidad 4 | See JB-T-107. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-107. |
| JB-R-108 | JB-T-108 | Full scope | Trinidad 4 | See JB-T-108. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-108. |
| JB-R-109 | JB-T-109 | Full scope | Trinidad 4 | See JB-T-109. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-109. |
| JB-R-110 | JB-T-110 | Full scope | Trinidad 4 | See JB-T-110. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-110. |
| JB-R-111 | JB-T-111 | Full scope | Trinidad 4 | See JB-T-111. | Full exercise unconfirmed. | not-run | Run JB-T-111 before relying on this individual claim. |
| JB-R-112 | JB-T-112 | Full scope | Trinidad 4 | See JB-T-112. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-112. |
| JB-R-113 | JB-T-113 | Full scope | Trinidad 4 | See JB-T-113. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-113. |
| JB-R-114 | JB-T-114 | Full scope | Trinidad 4 | See JB-T-114. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-114. |
| JB-R-115 | JB-T-115 | Full scope | Trinidad 4 | See JB-T-115. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-115. |
| JB-R-116 | JB-T-116 | Full scope | Trinidad 4 | See JB-T-116. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-116. |
| JB-R-117 | JB-T-117 | Full scope | Trinidad 4 | See JB-T-117. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-117. |
| JB-R-119 | JB-T-119 | Full scope | Trinidad 4 | See JB-T-119. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-119. |
| JB-R-120 | JB-T-120 | Full scope | Trinidad 4 | See JB-T-120. | Full exercise unconfirmed. | not-run | Run JB-T-120 before relying on this individual claim. |
| JB-R-121 | JB-T-121 | Full scope | Trinidad 4 | See JB-T-121. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-121. |
| JB-R-124 | JB-T-124 | Full scope | Trinidad 4 | See JB-T-124. | Full exercise unconfirmed. | not-run | Run JB-T-124 before relying on this individual claim. |
| JB-R-G1 | JB-T-G1 | Full scope | Trinidad 4 | See JB-T-G1. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-G1. |
| JB-R-144 | JB-T-144 | Full scope | Trinidad 4 | See JB-T-144. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-144. |
| JB-R-G3 | JB-T-G3 | Full scope | Trinidad 4 | See JB-T-G3. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-G3. |
| JB-R-145 | JB-T-145 | Full scope | Trinidad 4 | See JB-T-145. | Full exercise unconfirmed. | not-run | Run JB-T-145 before relying on this individual claim. |
| JB-R-G5 | JB-T-G5 | Full scope | Trinidad 4 | See JB-T-G5. | Full exercise unconfirmed. | not-run | Run JB-T-G5 before relying on this individual claim. |
| JB-R-G6 | JB-T-G6 | Full scope | Trinidad 4 | See JB-T-G6. | Full exercise unconfirmed. | not-run | Run JB-T-G6 before relying on this individual claim. |
| JB-R-G7 | JB-T-G7 | Full scope | Trinidad 4 | See JB-T-G7. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-G7. |
| JB-R-G8 | JB-T-G8 | Full scope | Trinidad 4 | See JB-T-G8. | Full exercise unconfirmed. | not-run | Run JB-T-G8 before relying on this individual claim. |
| JB-R-149 | JB-T-149 | Full scope | Trinidad 4 | See JB-T-149. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-149. |
| JB-R-150 | JB-T-150 | Full scope | Trinidad 4 | See JB-T-150. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-150. |
| JB-R-G10 | JB-T-G10 | Full scope | Trinidad 4 | See JB-T-G10. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-G10. |
| JB-R-G11 | JB-T-G11 | Full scope | Trinidad 4 | See JB-T-G11. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-G11. |
| JB-R-148 | JB-T-148 | Full scope | Trinidad 4 | See JB-T-148. | Full exercise unconfirmed. | not-run | Run JB-T-148 before relying on this individual claim. |
| JB-R-G14 | JB-T-G14 | Full scope | Trinidad 4 | See JB-T-G14. | Full exercise unconfirmed. | not-run | Run JB-T-G14 before relying on this individual claim. |
| JB-R-155 | JB-T-155 | Full scope | Trinidad 4 | See JB-T-155. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-155. |
| JB-R-156 | JB-T-156 | Full scope | Trinidad 4 | See JB-T-156. | Full exercise unconfirmed. | not-run | Run JB-T-156 before relying on this individual claim. |
| JB-R-157 | JB-T-157 | Full scope | Trinidad 4 | See JB-T-157. | Full exercise unconfirmed. | not-run | Run JB-T-157 before relying on this individual claim. |
| JB-R-L1 | JB-T-L1 | Full scope | Trinidad 4 | See JB-T-L1. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-L1. |
| JB-R-L2 | JB-T-L2 | Full scope | Trinidad 4 | See JB-T-L2. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-L2. |
| JB-R-L3 | JB-T-L3 | Full scope | Trinidad 4 | See JB-T-L3. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-L3. |
| JB-R-L4 | JB-T-L4 | Full scope | Trinidad 4 | See JB-T-L4. | Full exercise unconfirmed. | not-run | Run JB-T-L4 before relying on this individual claim. |
| JB-R-L5 | JB-T-L5 | Full scope | Trinidad 4 | See JB-T-L5. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-L5. |
| JB-R-L6 | JB-T-L6 | Full scope | Trinidad 4 | See JB-T-L6. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-L6. |
| JB-R-L7 | JB-T-L7 | Full scope | Trinidad 4 | See JB-T-L7. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-L7. |
| JB-R-B6-1 | JB-T-B6-1 | Full scope | Trinidad 4 | See JB-T-B6-1. | Full exercise unconfirmed. | not-run | Run JB-T-B6-1 before relying on this individual claim. |
| JB-R-B6-2 | JB-T-B6-2 | Full scope | Trinidad 4 | See JB-T-B6-2. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-B6-2. |
| JB-R-B6-4 | JB-T-B6-4 | Full scope | Trinidad 4 | See JB-T-B6-4. | Full exercise unconfirmed. | not-run | Run JB-T-B6-4 before relying on this individual claim. |
| JB-R-B6-5 | JB-T-B6-5 | Full scope | Trinidad 4 | See JB-T-B6-5. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-B6-5. |
| JB-R-125 | JB-T-125 | Full scope | Trinidad 4 | See JB-T-125. | Full exercise unconfirmed. | not-run | Run JB-T-125 before relying on this individual claim. |
| JB-R-126 | JB-T-126 | Full scope | Trinidad 4 | See JB-T-126. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-126. |
| JB-R-127 | JB-T-127 | Full scope | Trinidad 4 | See JB-T-127. | Full exercise unconfirmed. | not-run | Run JB-T-127 before relying on this individual claim. |
| JB-R-128 | JB-T-128 | Full scope | Trinidad 4 | See JB-T-128. | Full exercise unconfirmed. | not-run | Run JB-T-128 before relying on this individual claim. |
| JB-R-129 | JB-T-129 | Full scope | Trinidad 4 | See JB-T-129. | Full exercise unconfirmed. | not-run | Run JB-T-129 before relying on this individual claim. |
| JB-R-130 | JB-T-130 | Full scope | Trinidad 4 | See JB-T-130. | Full exercise unconfirmed. | not-run | Run JB-T-130 before relying on this individual claim. |
| JB-R-131 | JB-T-131 | Full scope | Trinidad 4 | See JB-T-131. | Full exercise unconfirmed. | not-run | Run JB-T-131 before relying on this individual claim. |
| JB-R-132 | JB-T-132 | Full scope | Trinidad 4 | See JB-T-132. | Full exercise unconfirmed. | not-run | Run JB-T-132 before relying on this individual claim. |
| JB-R-133 | JB-T-133 | Full scope | Trinidad 4 | See JB-T-133. | Full exercise unconfirmed. | not-run | Run JB-T-133 before relying on this individual claim. |
| JB-R-134 | JB-T-134 | Full scope | Trinidad 4 | See JB-T-134. | Full exercise unconfirmed. | not-run | Run JB-T-134 before relying on this individual claim. |
| JB-R-135 | JB-T-135 | Full scope | Trinidad 4 | See JB-T-135. | Full exercise unconfirmed. | not-run | Run JB-T-135 before relying on this individual claim. |
| JB-R-136 | JB-T-136 | Full scope | Trinidad 4 | See JB-T-136. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-136. |
| JB-R-137 | JB-T-137 | Full scope | Trinidad 4 | See JB-T-137. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-137. |
| JB-R-138 | JB-T-138 | Full scope | Trinidad 4 | See JB-T-138. | Full exercise unconfirmed. | not-run | Run JB-T-138 before relying on this individual claim. |
| JB-R-139 | JB-T-139 | Full scope | Trinidad 4 | See JB-T-139. | Full exercise unconfirmed. | not-run | Run JB-T-139 before relying on this individual claim. |
| JB-R-158 | JB-T-158 | Full scope | Trinidad 4 | See JB-T-158. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-158. |
| JB-R-159 | JB-T-159 | Full scope | Trinidad 4 | See JB-T-159. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-159. |
| JB-R-160 | JB-T-160 | Full scope | Trinidad 4 | See JB-T-160. | Full exercise unconfirmed. | not-run | Run JB-T-160 before relying on this individual claim. |
| JB-R-161 | JB-T-161 | Full scope | Trinidad 4 | See JB-T-161. | Full exercise unconfirmed. | not-run | Run JB-T-161 before relying on this individual claim. |
| JB-R-162 | JB-T-162 | Full scope | Trinidad 4 | See JB-T-162. | Full exercise unconfirmed. | not-run | Run JB-T-162 before relying on this individual claim. |
| JB-R-163 | JB-T-163 | Full scope | Trinidad 4 | See JB-T-163. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-163. |
| JB-R-164 | JB-T-164 | Full scope | Trinidad 4 | See JB-T-164. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-164. |
| JB-R-165 | JB-T-165 | Full scope | Trinidad 4 | See JB-T-165. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-165. |
| JB-R-166 | JB-T-166 | Full scope | Trinidad 4 | See JB-T-166. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-166. |
| JB-R-167 | JB-T-167 | Full scope | Trinidad 4 | See JB-T-167. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-167. |
| JB-R-168 | JB-T-168 | Full scope | Trinidad 4 | See JB-T-168. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-168. |
| JB-R-169 | JB-T-169 | Full scope | Trinidad 4 | See JB-T-169. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-169. |
| JB-R-170 | JB-T-170 | Full scope | Trinidad 4 | See JB-T-170. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-170. |
| JB-R-171 | JB-T-171 | Full scope | Trinidad 4 | See JB-T-171. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-171. |
| JB-R-172 | JB-T-172 | Full scope | Trinidad 4 | See JB-T-172. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-172. |
| JB-R-173 | JB-T-173 | Full scope | Trinidad 4 | See JB-T-173. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-173. |
| JB-R-174 | JB-T-174 | Full scope | Trinidad 4 | See JB-T-174. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-174. |
| JB-R-175 | JB-T-175 | Full scope | Trinidad 4 | See JB-T-175. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-175. |
| JB-R-176 | JB-T-176 | Full scope | Trinidad 4 | See JB-T-176. | Full exercise unconfirmed. | not-run | Run JB-T-176 before relying on this individual claim. |
| JB-R-177 | JB-T-177 | Full scope | Trinidad 4 | See JB-T-177. | Full exercise unconfirmed. | not-run | Run JB-T-177 before relying on this individual claim. |
| JB-R-178 | JB-T-178 | Full scope | Trinidad 4 | See JB-T-178. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-178. |
| JB-R-179 | JB-T-179 | Full scope | Trinidad 4 | See JB-T-179. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-179. |
| JB-R-180 | JB-T-180 | Full scope | Trinidad 4 | See JB-T-180. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-180. |
| JB-R-181 | JB-T-181 | Full scope | Trinidad 4 | See JB-T-181. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-181. |
| JB-R-182 | JB-T-182 | Full scope | Trinidad 4 | See JB-T-182. | Full exercise unconfirmed. | not-run | Run JB-T-182 before relying on this individual claim. |
| JB-R-183 | JB-T-183 | Full scope | Trinidad 4 | See JB-T-183. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-183. |
| JB-R-184 | JB-T-184 | Full scope | Trinidad 4 | See JB-T-184. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-184. |
| JB-R-185 | JB-T-185 | Full scope | Trinidad 4 | See JB-T-185. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-185. |
| JB-R-186 | JB-T-186 | Full scope | Trinidad 4 | See JB-T-186. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-186. |
| JB-R-187 | JB-T-187 | Full scope | Trinidad 4 | See JB-T-187. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-187. |
| JB-R-188 | JB-T-188 | Full scope | Trinidad 4 | See JB-T-188. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-188. |
| JB-R-189 | JB-T-189 | Full scope | Trinidad 4 | See JB-T-189. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-189. |
| JB-R-190 | JB-T-190 | Full scope | Trinidad 4 | See JB-T-190. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-190. |
| JB-R-191 | JB-T-191 | Full scope | Trinidad 4 | See JB-T-191. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-191. |
| JB-R-192 | JB-T-192 | Full scope | Trinidad 4 | See JB-T-192. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-192. |
| JB-R-193 | JB-T-193 | Full scope | Trinidad 4 | See JB-T-193. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-193. |
| JB-R-194 | JB-T-194 | Full scope | Trinidad 4 | See JB-T-194. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-194. |
| JB-R-195 | JB-T-195 | Full scope | Trinidad 4 | See JB-T-195. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-195. |
| JB-R-196 | JB-T-196 | Full scope | Trinidad 4 | See JB-T-196. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-196. |
| JB-R-197 | JB-T-197 | Full scope | Trinidad 4 | See JB-T-197. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-197. |
| JB-R-198 | JB-T-198 | Full scope | Trinidad 4 | See JB-T-198. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-198. |
| JB-R-199 | JB-T-199 | Full scope | Trinidad 4 | See JB-T-199. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-199. |
| JB-R-200 | JB-T-200 | Full scope | Trinidad 4 | See JB-T-200. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-200. |
| JB-R-201 | JB-T-201 | Full scope | Trinidad 4 | See JB-T-201. | Full exercise unconfirmed. | not-run | Run JB-T-201 before relying on this individual claim. |
| JB-R-202 | JB-T-202 | Full scope | Trinidad 4 | See JB-T-202. | Full exercise unconfirmed. | not-run | Run JB-T-202 before relying on this individual claim. |
| JB-R-203 | JB-T-203 | Full scope | Trinidad 4 | See JB-T-203. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-203. |
| JB-R-204 | JB-T-204 | Full scope | Trinidad 4 | See JB-T-204. | Full exercise unconfirmed. | not-run | Run JB-T-204 before relying on this individual claim. |
| JB-R-205 | JB-T-205 | Full scope | Trinidad 4 | See JB-T-205. | Full exercise unconfirmed. | not-run | Assertions listed in the matrix passed. Check remaining scope in JB-T-205. |
| JB-R-206 | JB-T-206 | Software scope · [map](#planner-parity) | Trinidad 4 · Windows | Locate both shores, river and dam, compare dates and return. | The camera reached all seven places. The photo fallback and return retained the local preview. | pass | [Previous map](#whole-lake-review). Screen reader and field work remain open. |
| JB-R-207 | JB-T-207 | [Reference builds and scenarios](#planner-parity) | Trinidad 4 · Windows | Same guest controls with Trinidad content. | Site code decoded. The three actions, shore return, story sequence, example and synthetic meeting worked. | pass | Software comparison only. V2, V3, V4 and V6 remain open. |
| RV1 | V1 | Participant procedure | Trinidad 4 | See V1. | No qualifying participant result. | not-run | [Record separately](#participant-procedure). |
| RV2 | V2 | Participant procedure | Trinidad 4 | See V2. | No qualifying participant result. | not-run | [Record separately](#participant-procedure). |
| RV3 | V3 | Participant procedure | Trinidad 4 | See V3. | No qualifying participant result. | not-run | [Record separately](#participant-procedure). |
| RV4 | V4 | Participant procedure | Trinidad 4 | See V4. | No qualifying participant result. | not-run | [Record separately](#participant-procedure). |
| RV5 | V5 | Participant procedure | Trinidad 4 | See V5. | No qualifying participant result. | not-run | [Record separately](#participant-procedure). |
| RV6 | V6 | Participant procedure | Trinidad 4 | See V6. | No qualifying participant result. | not-run | [Record separately](#participant-procedure). |
| RV7 | V7 | Participant procedure | Trinidad 4 | See V7. | No qualifying participant result. | not-run | [Record separately](#participant-procedure). |
| RV8 | V8 | Participant procedure | Trinidad 4 | See V8. | No qualifying participant result. | not-run | [Record separately](#participant-procedure). |
| Run-N1 | Auto-N1 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N2 | Auto-N2 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N3 | Auto-N3 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N4 | Auto-N4 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N5 | Auto-N5 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N6 | Auto-N6 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N7 | Auto-N7 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N8 | Auto-N8 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N9 | Auto-N9 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N10 | Auto-N10 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N11 | Auto-N11 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N12 | Auto-N12 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N13 | Auto-N13 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N14 | Auto-N14 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N15 | Auto-N15 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N16 | Auto-N16 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N17 | Auto-N17 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N18 | Auto-N18 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N19 | Auto-N19 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N20 | Auto-N20 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N21 | Auto-N21 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N22 | Auto-N22 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N23 | Auto-N23 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N24 | Auto-N24 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N25 | Auto-N25 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N26 | Auto-N26 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N27 | Auto-N27 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N28 | Auto-N28 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N29 | Auto-N29 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N30 | Auto-N30 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N31 | Auto-N31 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N32 | Auto-N32 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N33 | Auto-N33 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N34 | Auto-N34 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N35 | Auto-N35 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N36 | Auto-N36 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N37 | Auto-N37 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N38 | Auto-N38 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N39 | Auto-N39 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N40 | Auto-N40 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N41 | Auto-N41 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N42 | Auto-N42 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N43 | Auto-N43 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N44 | Auto-N44 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N45 | Auto-N45 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N46 | Auto-N46 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N47 | Auto-N47 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N48 | Auto-N48 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N49 | Auto-N49 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N50 | Auto-N50 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N51 | Auto-N51 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N52 | Auto-N52 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N53 | Auto-N53 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N54 | Auto-N54 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N55 | Auto-N55 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N56 | Auto-N56 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N57 | Auto-N57 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N58 | Auto-N58 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N59 | Auto-N59 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N60 | Auto-N60 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N61 | Auto-N61 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N62 | Auto-N62 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N63 | Auto-N63 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N64 | Auto-N64 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N65 | Auto-N65 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N66 | Auto-N66 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N67 | Auto-N67 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N68 | Auto-N68 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N69 | Auto-N69 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N70 | Auto-N70 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N71 | Auto-N71 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N72 | Auto-N72 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N73 | Auto-N73 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N74 | Auto-N74 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N75 | Auto-N75 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N76 | Auto-N76 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N77 | Auto-N77 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N78 | Auto-N78 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N79 | Auto-N79 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N80 | Auto-N80 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N81 | Auto-N81 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N82 | Auto-N82 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N83 | Auto-N83 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N84 | Auto-N84 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N85 | Auto-N85 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N86 | Auto-N86 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N87 | Auto-N87 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-N88 | Auto-N88 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-B89 | Auto-B89 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-B90 | Auto-B90 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-B91 | Auto-B91 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-B92 | Auto-B92 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-B93 | Auto-B93 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-B94 | Auto-B94 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-B95 | Auto-B95 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-B96 | Auto-B96 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-B97 | Auto-B97 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-B98 | Auto-B98 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-B99 | Auto-B99 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-B100 | Auto-B100 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-B101 | Auto-B101 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-B102 | Auto-B102 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-B103 | Auto-B103 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-B104 | Auto-B104 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-B105 | Auto-B105 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-B106 | Auto-B106 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-B107 | Auto-B107 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-B108 | Auto-B108 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-B109 | Auto-B109 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-B110 | Auto-B110 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-B111 | Auto-B111 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-B112 | Auto-B112 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-B113 | Auto-B113 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-B114 | Auto-B114 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-B115 | Auto-B115 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-B116 | Auto-B116 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-B117 | Auto-B117 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-B118 | Auto-B118 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-B119 | Auto-B119 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-N17 | CO-N17 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-N19 | CO-N19 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-N20 | CO-N20 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-N21 | CO-N21 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-N23 | CO-N23 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-N24 | CO-N24 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-N25 | CO-N25 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-N26 | CO-N26 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-N27 | CO-N27 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-N28 | CO-N28 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-N32 | CO-N32 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-N33 | CO-N33 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-N34 | CO-N34 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-N38 | CO-N38 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-N52 | CO-N52 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-N76 | CO-N76 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-N77 | CO-N77 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-N78 | CO-N78 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-N108 | CO-N108 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-N109 | CO-N109 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-N110 | CO-N110 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-N111 | CO-N111 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-N112 | CO-N112 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-N113 | CO-N113 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-N114 | CO-N114 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-N115 | CO-N115 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-N116 | CO-N116 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-N117 | CO-N117 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-N118 | CO-N118 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-N130 | CO-N130 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-N131 | CO-N131 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-N132 | CO-N132 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-N133 | CO-N133 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-N134 | CO-N134 | Node · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-O1 | CO-O1 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-O2 | CO-O2 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-O3 | CO-O3 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-O4 | CO-O4 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-O5 | CO-O5 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-O6 | CO-O6 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-O7 | CO-O7 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-O8 | CO-O8 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-O9 | CO-O9 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-O10 | CO-O10 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-O11 | CO-O11 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-O12 | CO-O12 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-O13 | CO-O13 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-O15 | CO-O15 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-O16 | CO-O16 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-O17 | CO-O17 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-O18 | CO-O18 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-O19 | CO-O19 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-O20 | CO-O20 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-O21 | CO-O21 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-O22 | CO-O22 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-O23 | CO-O23 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-O24 | CO-O24 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-O25 | CO-O25 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-O26 | CO-O26 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-O27 | CO-O27 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-O28 | CO-O28 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-O30 | CO-O30 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-O31 | CO-O31 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-O32 | CO-O32 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-O33 | CO-O33 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-O34 | CO-O34 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-O35 | CO-O35 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-O39 | CO-O39 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-O40 | CO-O40 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-O41 | CO-O41 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-O42 | CO-O42 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-O57 | CO-O57 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-O58 | CO-O58 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-S1 | CO-S1 | Shore · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-S2 | CO-S2 | Shore · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-S3 | CO-S3 | Shore · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-S4 | CO-S4 | Shore · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-S5 | CO-S5 | Shore · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-T1 | CO-T1 | Trinidad · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-T2 | CO-T2 | Trinidad · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-T3 | CO-T3 | Trinidad · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-T4 | CO-T4 | Trinidad · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-T5 | CO-T5 | Trinidad · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-T6 | CO-T6 | Trinidad · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-T7 | CO-T7 | Trinidad · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-T8 | CO-T8 | Trinidad · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-C1 | CO-C1 | Critical · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-C2 | CO-C2 | Critical · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-C3 | CO-C3 | Critical · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-C4 | CO-C4 | Critical · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-C5 | CO-C5 | Critical · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-C6 | CO-C6 | Critical · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-C7 | CO-C7 | Critical · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-C8 | CO-C8 | Critical · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-C9 | CO-C9 | Critical · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-C10 | CO-C10 | Critical · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-C11 | CO-C11 | Critical · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-L01 | CO-L01 | Grid and extent · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-L02 | CO-L02 | Grid and extent · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-L03 | CO-L03 | Grid and extent · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-L04 | CO-L04 | Grid and extent · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-L05 | CO-L05 | Lake · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-L06 | CO-L06 | Lake · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-L07 | CO-L07 | Lake · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-L08 | CO-L08 | Lake · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-L09 | CO-L09 | Lake · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-L10 | CO-L10 | Lake · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-L11 | CO-L11 | Lake · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-L12 | CO-L12 | Lake · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-L13 | CO-L13 | Lake · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-L14 | CO-L14 | Lake · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-L15 | CO-L15 | Lake · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-L16 | CO-L16 | Lake · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-L17 | CO-L17 | Grid and extent · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-L18 | CO-L18 | Grid and extent · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-L19 | CO-L19 | Grid and extent · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-L20 | CO-L20 | Grid and extent · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-S6 | CO-S6 | Shore · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-R1 | CO-R1 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-R2 | CO-R2 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-P1 | CO-P1 | Grid and extent · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-P2 | CO-P2 | Grid and extent · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-P3 | CO-P3 | Grid and extent · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-P4 | CO-P4 | Lake · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-P5 | CO-P5 | Lake · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-P6 | CO-P6 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-P7 | CO-P7 | Outing · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-P8 | CO-P8 | Trinidad · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| Run-CO-P9 | CO-P9 | Trinidad · [recipe](#browser-replay) | Trinidad 4 · Windows | All named assertions. | Completed. | pass | Only this automated subset. |
| RX15 | X15 | Fixed synthetic generator and package check | Trinidad 1 · Windows | See X15. | Tracked bytes and stage digests agreed. | pass | [Trinidad delivery](#trinidad-delivery) |
| RX18 | X18 | limits.inspect at 0.81 bar | Trinidad 1 · Windows | See X18. | First failed projection at minute 42. | pass | Synthetic 60-minute fixture only. |
| RX11 | X11 | Outing filter | Trinidad 1 · Windows | See X11. | Visibility changed during a swim. | pass | Browser simulation. |
| RX12 | X12 | Outing filter | Trinidad 1 · Windows | See X12. | Returned after proof and briefing. | pass | Browser simulation. |
| RY06 | Y06 | Node clearance tests | Trinidad 1 · Windows | See Y06. | Depth, missing fields, timed projection, turn and reserve checks passed. | pass | [Test fixtures](../../tests/clearance.test.cjs) only. |
| RY10 | Y10 | Staged delivery | Trinidad 1 · Windows | See Y10. | Next meeting decoded and separate invitations opened. | pass | No real messages. |

### Planner parity

**Trinidad 4 · 26 December 2026.** Compare the ordinary address with the published [Pueblo and Blue Hole](../SOURCES.md#planner-editions) editions. Blue Hole serves its Pages branch. Then check one synthetic invitation at Trinidad. The comparison covers the guest flow and controls. The pin, logbook identity, water reference and dive examples belong to Trinidad alone.

- **Welcome and codes.** At 390 × 844 and desktop size, compare the artwork proportions, Bubbles, greeting, site code and order of the three choices. Tap the 58 px code beside the title and the 40 px code in the header. Both open **Dive site QR code**. Decode the enlarged site code independently. Expect `site;1021618`. The header icon is a button and can be too small to scan directly. In Plan keep an example or supplied buddy separate. Confirm the pin opens the intended point and a shop meeting stays a shop meeting.
- **Small displays.** At 320 × 568 a normal invitation now fits the meeting and choices. Long messages can scroll. A long note in landscape pushed every action out of sight. The compact layout places the actions beside the meeting. At 568 × 320 and 667 × 375 inspect all three choices, open the proposal with the keyboard and read the meeting in Plan. With a damaged link the alert also pushed Read the plan below the fold. Open `#invite=bad` at 320 × 568 and both landscape sizes. Check the example warning, QR, pin and three buttons together. Tap Read the plan and confirm the example. Reload the cleaned address and expect the ordinary artwork in portrait. At 130% text a browser width cap wrapped the Tree hunt header and clipped Next. Verify Next and Back at the waterline.
- **Explore.** Compare a single camera at the pin, over the lake, at the dam and back. The first view distinguishes simulated water and fictional objects. Check seven places, heading, both banks, loss of graphics and the separate photo dates. A pan once left Dam selected. A hold could start the ruler on the wide view. Follow the [map exercise](../../tests/qa-browser/lake/QA_PLAN.md) to check the selected row, announcement text, completed legs and return.
- **Adventure and Plan.** Follow the chair, crayfish, school in the tree, buddy signal and wetsuit callback in order. Verify both buddies on ascent in portrait. The [30-minute examples](../TERRAIN.md#display-geometry) stayed above the modeled bed at one-second samples. Distinguish the fixed replay’s 11:00–16:00 circuit and 18:01–21:01 hold from the editable sample’s 15:00 turn and 18:00–21:00 hold. The guest gas assumption is a separate calculation. Check the 30 ft, 30 minute example, a received plan with other values and the private preview in both unit systems.
- **Terrain.** [Rebuild the surroundings](../TERRAIN.md#rebuild-the-lake-surroundings) and the [local checks](../TERRAIN.md#rebuild-both-tiles). Compare the three halfway bands, 204 bank readings and 419 additional comparisons. The west shelf now reaches farther from the pin. The low-water edge fit worsened slightly. Both ranges met the [area and volume checks](../TERRAIN.md#lakewide-check) at 23 levels. Use a dated survey for point depths.
- **Updates.** Mix the [prior release](../SOURCES.md#planner-editions) with the current index, controller, site, template, atlas, fixed profile, timing reader and replay, one change per run, then reverse the direction. A stale profile previously moved a stop to 25:00. Expect a consistent replay, a disabled optional control or a bounded update before opening the message. Keep the fragment on a refused update and the written guide available. A missing timing script now gets one online retry for a timed link. With repeated loss, identify the example and reopen the original message after recovery. See the [fault procedure](../../tests/qa-browser/trinidad/QA_PLAN.md#what-can-fail).

**Local result.** On 26 December 2026 an isolated Windows build passed 154 Node checks and 121 browser checks. Node.js 24.24, Python 3.12, Playwright 1.62.1 and Chrome 159.0.8154.113 with software WebGL ran the [replay](#browser-replay). The active Outing selection ran 76 checks, Lake 14, Critical 11, Trinidad 10, Shore 6 and Delivery, Workshop, Compare and Research one each. The 248 named assertions in the table are a subset of these 275 passes. The 36 mixed-version and 11 interrupted-load exercises are additional. The release and preview manifests matched at SHA-256 `75a4431d6988b8421f730c6eede2541fc2b7783074a1889a293276b8635d603a`. The comparison and terrain files rebuilt byte for byte.

**Short-screen follow-up.** A fresh visit with a broken invitation exposed the cutoff above. The updated CO-P6 exercise failed first in portrait, then in short landscape. It passed at all three sizes on the corrected package, SHA-256 `8ae77493215ffb593bf5117eb1cc8f7cd3fb2ae4d2417fbde8c7d96f77f9e6e1`. Only the stylesheet changed in the site files. Repeat the full suite on this package before release.

These checks use synthetic data, captured desktop browser views and controlled failures. QR payload decoding does not establish MySSI acceptance. Actual screens, human interpretation, on-site conditions and qualified assessment remain separate tasks.

### South Shore depth review

**Trinidad 3** refines the bed in Explore, the pocket atlas and replay. The [terrain record](../TERRAIN.md#from-fishing-contours-to-a-local-bed) gives the visual fishing-chart comparisons, river alignment, daily gauge levels, raw tile digests and residuals. Whole lake still shows dated photographs and land relief. There are no measured depths for the pin in this project.

**What changed.** Trinidad 2 put the trough too close to shore and missed much of the western flat. At a halfway drop from the pin to the lowest part of each section, the three crossings moved from 649, 662 and 612 ft north to 1,144, 773 and 668 ft. The order is northwest, north and northeast. All three are closer to the visual bands and remain slightly shoreward. The fishing chart supplies relative shape. Its reference elevation is unknown.

- [Both banks](../TERRAIN.md#profile-and-shoreline-checks) now follow the three dated waterlines more closely. Mean absolute elevation differences went from 8.79 to 1.11 ft over the original 204 checks. Over 419 additional readings they went from 8.32 to 1.20 ft. The largest additional difference was 10.29 ft on a steep north bank. These are fits to the source photographs. They cannot establish depth accuracy on a dive.
- The first revision met area and storage limits while flooding too much land in a narrow elevation range. From 6,181.32 to 6,185 ft the local gain fell from 34.19 to 18.58 acres against 21 for the lake. Compare [all 80 intervals](../TERRAIN.md#lakewide-check) with clipped triangles. The smallest positive margin is about 0.13 acre. The source areas are rounded to whole acres. The independent dry-bank check at (1,380, −900) is now 6,183.49 ft. The 4,312 common nodes match and all 21,458 sampled dry land nodes keep the DEM elevations.
- At all 2,001 slider positions, a sweep of 1,001 route times per level found at least 4.58 ft between the center of the pair and the modeled bed and ledges. Check the separate swimmer envelopes, tree, fish, shallow approach and return stop. A fresh pick at (71, −756) with the rock layer hidden at High gives about 34.2 ft or 10.4 m. Check the bank above water in both units too. A reading reaches a draft only on an explicit request.
- Looking south from above the tree, the pin is already wet at 6,178.00 ft. The gravel point remains exposed on the left through 6,178.27 ft. At 6,178.28 ft its label disappears. A first reading of phone screens left the reason unclear. The angle status now says **Point underwater** and describes the View options button when focus returns. Reset and a manual change of direction retire that cue. Verify layout at 320 px and in landscape.
- Replay at Reset now reaches 27.88 ft. The 15 ft stop and single three-minute hold remain. The course label check rejects a marker covering Tree on the outbound or return leg. At 320 px equal columns clipped the final letter of South Shore in Profile. The two selectors now use the space their options need. The replay check compares their widths with native controls sized to the same text. To repeat the [local research display](../../tests/qa-browser/research.cjs) use 0.85 bar, air, a 30-minute swim, an hour at the surface and 3.5 minutes of the second swim. Independent midpoint integration at 0.1 s intervals gave 0.665910 bar for the 146-minute compartment, replacing 0.680643 on the old route. Neither pressure is a field reading.
- A complete old route alongside a new bed put the pair up to 9 ft below the drawing. [Entry and map tests](../../tests/qa-browser/shore.cjs) check retry before the invitation opens, a stale terrain reader, changing units and tour steps, and a complete reload. With an incompatible reader, keep the written plan available and the map hidden. Exercise both directions. Reject new tiles with their new decoder alongside an older route, and refuse an older atlas in the current page. The edition check applies to every map repaint. The scene and its camera also have to match before opening Free swim.
- For a separate transition exercise use the previous [release](../RELEASE.md) and the Trinidad 1 reader from [63cbad8](../SOURCES.md#planner-editions). Intercept package requests locally. Exercise old and new entry files, guides, route, whole-lake viewer and invitation readers, then retry with matching files. All 24 combinations preserved the intended destination or invitation. In 11 more visits at 320 × 568, hold one tile or decoder, open a replacement invitation over a synthetic Pro draft, switch units and change places. Try late, older, damaged and failed responses, including a complete older pair with its decoder. Confirm the replacement meeting, private draft separation, current map step and units after completion or recovery. Six more visits checked older scene and camera files separately and together, older scenery, a missing atlas, and a complete build. Four further visits started on the previous page with a new scene, a new scene and lens, only a new lens, then all matching files. In an earlier draft the mixed scene kept scheduling frames after the page had hidden its canvas. Both mixed scene trials now stop before any WebGL allocation or scene frame. The other two open the map. Only supported views opened. No browser download or off-package request occurred.

**Build and scope.** The [local commands](#browser-replay) on 25–26 December 2026 Mountain time used Windows, Node 24.24, Python 3.12, Playwright 1.62.1 and Chrome 159 with software graphics. Release and preview manifests matched at SHA-256 `8b73269f2222d940d1b61c76136d5f4ba5c47596630a24fec0f9b1d1995c780a`. The two grids, bank readings and comparison page rebuilt byte for byte. All 151 Node and 115 browser checks passed. The browser set covers 74 selected outing, 11 critical, six shore, eight Trinidad, 12 lake and one each for delivery, workshop, comparison and research. The 45 transition trials above are separate. Physical devices, participant trials, qualified review and field measurements remain open. The following sections record the earlier editions.

### Whole lake review

**Trinidad 2** adds [Whole lake](../TERRAIN.md#whole-lake) to Explore and the Shore guide. For the [map procedure](../../tests/qa-browser/lake/QA_PLAN.md) the bridge between the historical photos and the illustrative dive is the same fixed South Shore pin. A photo, a reservoir elevation and a depth are different things. The aerials do not supply a dive track.

**Build and scope.** Local replay on 25 December 2026 Mountain time used Windows, Node.js 24.24, Python 3.12, Playwright 1.62.1 and Chrome 159.0.8154.113 with software WebGL. The release and preview manifests share SHA-256 `a678689fd6b01b40f7bcc86dc6606307db8efe41c2c6b5cd775aea5ee6c53c61`. The manifest covers 73 files for the site, the staging marker and the holding page. Check the served files separately using the [release instructions](../RELEASE.md#before-promoting-the-source-pr).

- [Rebuild](../TERRAIN.md#rebuild-the-photographs-and-land) from the three USDA editions and the 3DEP grid reproduced all four files exactly. The local terrain generator reproduced both South Shore tiles. We checked the three USGS records, the 2013 estimate and the Corps area estimates of 426, 694 and 670 acres in date order. Ground details can shift by about two photo pixels. The relief uses one land surface displayed at twice its vertical scale for all three dates.
- Replaying CO-L04 against the [first release](../RELEASE.md#recover) (`63cbad8`) exposed the 6,115 ft contradiction in F13. The conservative local area test returned 58.90 acres at a table limit of zero. The [new drawing](../TERRAIN.md#lakewide-check) satisfies the limits at the 22 regression levels and in a separate comparison at all 7,501 hundredths of a foot. This screens out impossible totals. It cannot confirm a depth or the presence of a submerged tree, rock or shelf.
- At 320 × 568, 390 × 844, 667 × 375, 768 × 1024 and 1280 × 720 the fit showed the north shore, South Shore, river end and dam. At 1440 × 900 all seven labels fit. Tap, pinch, drag, keys, the compass, changing dates and loss of graphics were exercised. Late responses left the more recent selection intact. A broken photo leaves the place descriptions and a retry. A failed tilt leaves a usable flat aerial. Returning to the dive preserves the water preview and private draft.
- A parking warning first displaced Read the plan. Cropping the banner made the choices fit but failed the existing aspect check. Compact spacing restored the full artwork and kept all three choices visible on an ordinary 320 × 568 visit. Long invitations can scroll. The parking warning comes before the directions link on both invitation and plain visits. The welcome now labels the MySSI code. A place button zooms the aerial, while South Shore model opens the local dive or its written guide.
- We corrected stale checks for the survey disclaimer, night preview and untimed turn. The guest and guide now see an illustrated objective where applicable. A meeting after dark suggests a lighting preview. An ordinary projection assumes the turn halfway through the dive. Only an attached timed swim supplies a turn schedule. The flag rule and access warnings have [separate sources](../SOURCES.md#access-equipment-and-emergency).
- For a cross-version replay, stage Trinidad 1 and Trinidad 2 separately. Intercept only synthetic local requests as in [the map tests](../../tests/qa-browser/lake.cjs). Load the old shell with the new guide and presenter. Mix an old shell with the new controller and reverse them. Serve the old outing reader once or twice to the new shell on both the invitation and `#lake` paths. All seven combinations recovered the intended meeting or map. A persistent mismatch retried once, withheld the invitation and offered a manual reload. One replay read the default button before startup had finished. Check the incoming fragment before the controller consumes it and read the enabled button once the guide is interactive. The previous wording in an old data file remains historical. Reopen the current edition for current guidance.

**First-frame check.** One full browser run reported 24 changed pixels in the JB-171 crop after leaving the tree. The corresponding full-screen captures were byte-identical. Holding the diver image in a separate replay changed eight pixels between the initial and loaded crop. Three ordinary loads had no difference. In all four trials the loaded crop compared exactly with the return. The exact cause of the 24 pixels remains open under F11. The test now requires the loaded diver artwork, fonts and a stable initial pair of frames before the return checks. The original comparison requires zero pixels with a channel change greater than two.

**Results.** The [commands](#browser-replay) passed 147 Node cases and 112 browser cases. The latter comprise 72 selected outing cases, 11 critical, five shore, eight Trinidad, 12 lake and one each for delivery, comparison, workshop and synthetic research. The seven mixed-version observations above are separate. The named assertions in the matrix cover only their stated behavior. V1–V8, field observations, current qualified review and actual phone and assistive-technology trials remain separate.

### Shore review

[Local controls](../TERRAIN.md#december-shoreline) and the [five views](../../tests/qa-browser/shore/QA_PLAN.md) use the group’s fixed pin, the moving South Shore waterline and the gravel point. The camera above the illustrated tree looks south. At Reset the point is visible on the left. At the dated level the point and pin are underwater. Test the spoken line, alternate angle and short tour as well as the map. At High a fresh pick on the bed below the hidden shelf at X = 71, Z = −756 ft displayed 45.0 ft and 13.7 m in Trinidad 1 and 2. See the [revised control](#south-shore-depth-review) for Trinidad 3. The meter reads the model.

Earlier trials caught a waving group after the gravel tip disappeared, a clipped tour footer at 320 × 568 and a walleye visible before the turn. The pin and the gravel point go under at different heights. At 6,178.00 ft the first page of Tree hunt originally treated the pin as dry because it checked the point. The corrected page checks the pin itself, including when the visitor goes Back. The point remains visible on the left. Tapping a boat opens traffic guidance from the phone overview. The second light traces two full visible circles on return. One run read the previous tree label before the first frame facing shore. The replay now waits for the point and checks that it is the only visible label.

At 6,190 ft the moving Shore label and marker covered Lake pin. The comparison now puts Point and Lake pin in separate rows with leaders and keeps Shore to the left. The phone check measures the drawn labels and markers at 25 elevations. The Reset test compares rendered colors to avoid an unbounded binary diff of full PNG files. The short-screen controls fit all eight pages. The reveal starts with a branch. Wink finds the walleye on the return. The [terrain suite](../../tests/shore.test.cjs) checks physical separation within the drawing. Actual shoreline recognition, entry conditions and underwater objects are unverified.

### Trinidad delivery

**Earlier release · [Trinidad 1](../RELEASE.md#recover) (PR #1)**

The first release remains a comparison point for mixed-file tests and rollback. Its observations below apply to that package only.

Local replay on 25 December 2026 Mountain time used Node.js 24.24, Python 3.12, Playwright 1.62.1 and desktop Chrome 159.0.8154.113 with software WebGL. Test profiles use synthetic invitations. The [recipe](#browser-replay) identifies the selected tests and package. The 143 Node and 100 browser cases below exercised Trinidad 1. These local tests established neither hosted behavior nor participant or field acceptance.

The SHA-256 of the [package](../RELEASE.md#build-a-candidate) manifest is `0b244fb758c574e45e438d886432b878bfcadd30e16e4617222d57f019e09fc2`. It covers the release files and holding page. Reimporting the pinned USGS GeoTIFF matched the cached dry land. Regenerating both tiles from that cache reproduced the checked-in bytes.

- [Domain, terrain and model](../../tests/trinidad.test.cjs) · 143 Node tests. Both tile payloads, camera controls, profile calculations, season, codec rejection, pressure and local paths.
- [Shore](../../tests/qa-browser/shore.cjs) · Five cases including late or missing relief, measurement and old files.
- [Site](../../tests/qa-browser/trinidad.cjs) · Eight cases. Level and unit independence, complete map, missing data, timing reader, QR, the exposed point with a submerged pin and both tours.
- [Critical](../../tests/qa-browser/critical.cjs) · Eleven browser checks on row identity, decimal order, competing writes and corrections.
- [Outing](../../tests/qa-browser/outing.cjs) · 72 selected cases including Pro, guest Plan, scripted and static visits, return, the eight-page tour, print and Adventure. Historical exercises use earlier screens.
- [Delivery](../../tests/qa-browser/delivery.cjs), [workshop](../../tests/qa-browser/workshop.cjs), [comparison](../../tests/qa-browser/compare.cjs) and [research](../../tests/qa-browser/research.cjs) · Four more checks passed. The fixed synthetic generator reproduced the comparison page. The release and preview manifests matched.

**F09.** A previous editor could see its high water preview in Review and a different unit label from the person opening the invitation. A late basin could also cache a partly drawn map. The atlas now needs both tiles. The guide at High with a US display can share a metric proposal. Both people see the same reference shoreline at 1,882.91 m. Toggling guest units twice preserves the copy. The test compares pixels, allowing at most one value of antialiasing difference on 64 individual channels, plus exact text, pin destination and proposal fields. Inserting an old timing reader triggered a single recovery attempt or a closed invitation with the written guide available.

**Site code.** The supplied MySSI QR and the generated small and enlarged codes decoded to `site;1021618`. The listing reads Lake Trinidad State Park South Shore. A synthetic buddy decodes separately. Verify acceptance on an actual receiving phone before relying on it.

### Assurance by obligation

The matrix pairs 203 active clauses and 29 retirements. Each `JB-T` procedure sets out the full obligation. A corresponding `not-run` means the full procedure has no complete Trinidad result, including where a subset passed. The named rows in the same matrix identify narrower automated assertions. Use the evidence column and findings before adopting an operational claim. Cases without a recorded result remain open. Historical exercises are preserved in [the parent register](../HISTORY.md#last-parent-revision). Old approvals, test outcomes and release receipts remain with that revision.

127 current IDs have at least one named automated subset in this matrix. The remaining 76 have no mapped automated subset. Counts describe traceability only. No entire individual or participant procedure is closed based on another lake’s results.

### Correction replay

Y01–Y10 retain the earlier failure mechanisms. For the present edition use the [critical cases](../../tests/qa-browser/critical.cjs), [clearance tests](../../tests/clearance.test.cjs) and [precision checks](../../tests/limits-display.test.cjs). X06 and X07 describe a historical writer. When Web Locks are unavailable the current user selects the visible link manually. X01 and X02 now use the Trinidad example pressure. F01–F06 retain the original failures as history. The corrections do not remove the need for qualified and hardware checks.

### Owner acceptance

The owner supplied the South Shore pin and then the MySSI listing. Integrating this destination into the source repository is separate from operational acceptance. The first release went live through [GitHub Pages](../RELEASE.md). The whole-lake expansion follows the request to see the north shore and dam and to recheck factual claims. The South Shore refinement uses fishing maps to estimate the shape of the lakebed without adding downloads. The [return to the familiar planner experience](#planner-parity) keeps the same scope. Field sign-off and current professional review are still outstanding. See [JB-C5 and JB-C6](CONSTRAINTS.md#constraints) and the [open work](ROADMAP.md#open-work).

### Evidence boundaries

Browser profiles, controlled faults and software graphics test the interface. No real calls, messages, GPS positions or platform clipboard contents are needed. Verify physical phones, sunlight, actual QR handling, messaging clients and unassisted interpretation independently. Synthetic examples do not supply a measured lake bottom or an operational dive plan.

### Browser replay

From the checkout root use Node.js 24, Python 3, Playwright resolvable from Node and `CHROME_PATH` pointing to Chrome. Run in a POSIX shell. Keep browser profiles, output and both package roots outside the checkout. On Windows use the [PowerShell setup](../../README.md#run-a-local-copy), set `STAGE` to the full path of the staged site and use a new `CAPTURES` folder per suite.

```sh
set -eu
out=$(mktemp -d)
node --test tests/*.test.cjs
node tools/compare.cjs > "$out/compare.html"
cmp "$out/compare.html" compare.html
python3 tools/stage.py "$out/build"
python3 tools/stage.py "$out/build" --check
export STAGE="$out/build/site"
mkdir "$out/outing"
CAPTURES="$out/outing" node --test --test-name-pattern='^Plan 4 |^JB-060 |^V17 interrupted core|^V17 V20 scripts off|^V46 |^V51 |^V32 |^V36 |^V37 |^V39 |^JB-G1 |^JB-G9 |^JB-G10 |^JB-G11 |^JB-G13 |^JB-L1 |^JB-L2 |^JB-L7 |^JB-059 |^JB-067 |^JB-068 |^JB-116 |^JB-117 |^JB-078 |^JB-079 late |^JB-080 ' tests/qa-browser/outing.cjs
for suite in critical shore trinidad lake delivery workshop compare research
do
  mkdir "$out/$suite"
  CAPTURES="$out/$suite" node --test "tests/qa-browser/$suite.cjs"
done
```

Use the [terrain rebuild](../TERRAIN.md#rebuild-both-tiles), [surrounding terrain](../TERRAIN.md#rebuild-the-lake-surroundings) and [release recipe](../RELEASE.md#build-a-candidate) for source-sensitive changes. Record failing inputs before a retry. The unfiltered outing archive also describes retired screens. Use only the named current cases as evidence for this edition. The [Trinidad review](../../tests/qa-browser/trinidad/QA_PLAN.md), [lake checks](../../tests/qa-browser/lake/QA_PLAN.md) and [phone sequence](../../tests/qa-browser/explore/QA_PLAN.md) include separate human tasks.

### Replay notes

Use a fresh profile with the local site or route a fictitious secure origin to the package as in [the outing harness](../../tests/qa-browser/outing.cjs). X01 and X05–08 used a 360 × 740 viewport, reduced motion and no WebGL. X02–03 used 390 × 844 without WebGL. Keep all inputs synthetic.

**X01 · identity after removal.** Choose Read the plan → Settings → Enable Pro Mode. Enter 18 June 2027, 10:00, Shop A. Advance twice with the default route. Use 39 ft, 20 min, air, 3000/1500/500 psi. Add two more divers and remove the first. For Divers 2 and 3 choose AL80, 3000 psi, then 18 and 12 L/min respectively. Compare each legend with Turn and Surface. The independent expected gauge at minute t is 3000 − rate × t × (0.81 + 0.0980665 × 39 × 0.3048) / 1.01325 / (77.4 × 28.316846592 / 3000). Use t = 10 and 20. Floor the resulting psi to tenths to compare with the summary. Repeat with a middle deletion, then an error and recovery. Keep the earlier [invalid-row exercise](../../tests/qa-browser/outing.cjs) separate. It never checks the successful labels.

**X05–08 · Plan 4, two actual pages, one fake clipboard.** Before opening either page, install a shared synthetic clipboard stub in one secure browser context. Defer each writeText promise and update the single destination only on success. Open two pages with the current four-step editor. Use Shop A and Shop B at the time above, 39 ft, AL80, 3000 psi, 18 L/min and default limits. Review and select Share link on each. Click Copy link in A, defer its write, click Copy link in B, inspect the pending notices, settle A with success and then denial in separate runs. Retry B after each. Decode the final URL with Outing.decode. Repeat with navigator.locks unavailable and settle B before A. Compare the decoded destination to both pages’ messages after settlement. Then change the fragment in A to `#invite=bad` and then B’s fragment without leaving the document. Check the example notice, meeting, hidden proof and retained edit behind Pro. The fixture tests browser coordination with a synthetic sink. Actual clipboard permissions and delayed OS writes remain separate. The historical JB-056 case targeting `#preview` cannot perform this exercise on Plan 4.

### Numeric replay

These are diagnostic inputs, never proposed dives. Use [clearance](../../src/clearance.js), [codec](../../src/outing.js) and [itinerary](../../src/itinerary.js) via Node from the repository root. For X02, X09, X13 and X16 use elevation 6178 ft, air, a 12 L water-capacity cylinder with 180 bar and 18 L/min. The common start is 140 bar. Untimed X02 uses 18.288 m, 10 min and 120.47/100.94 bar. Compute 140 − 18 × t × (0.81 + 0.0980665 × 18.288) / 12 at five and ten minutes. For the sample timed route use 45 ft, 30 min and 85/50 bar. The depth integrals at 15 and 30 min are 169.164 and 292.608 metre-minutes. For X09 replace duration index 6 by 1 and use 28.1 min. Keep the route and pressure boundaries distinct.

For X03 use Outing.encode with 2026-11-02, 09:00, Workshop, blank host and message, goal Sunken tree, SI, the timed quantities above with depth 13.716 m and Itinerary.sample.with(7,13600000). Open the fragment and choose Read the plan. Check the 2:00 and 23:00 entries. For X04 use start 3000 psi. Try turn 86.538326 bar and reserve 1255.132303 psi in US. Then try turn 1023.686346 psi and reserve 70.580689 bar in SI. The latter gap is positive by 6.84128 × 10⁻¹⁵ bar using the exact decimal factor. Binary subtraction alone can reverse that sign. Use integer source units and retain the printed originals.

For X14 start an instrument with `freeSwim()`, set depth to 10 m with zero elapsed time, then measure one minute of pressure use. The independent expected drop is 3000 × 18 × (0.81 + 0.0980665 × 10) / (1.01325 × 77.4 × 28.316846592) = 43.54172632 psi. On separate fresh instances at 10 m set elapsed seconds to 60 × (3000 − target psi) divided by that one-minute drop. Compare 501, 500, 200.1 and 200 psi, the flags, the surface exception and the fresh start with [lens formatting](../../src/lens.js). Use the [instrument tests](../../tests/free-swim.test.cjs) for the other boundaries.

### Participant procedure

Use [V1–V8](#validation-cases) for current tasks and [the visitor guide](../GUIDE.md) for the public instructions. Borrow only the unaided observation method from the [historical field sequence](../HISTORY.md#docs-verification-field-sequence). Keep the first interpretation before giving prompts. Record role, device, setting, conditions, observed result, source revision and the next check. Older facilitator questions involving retired screens apply to their original builds only.

## Findings and gaps

| Finding | Affected IDs | Severity and impact | Counterexample | Cause | Disposition and owner | Retest | Status and next action |
| --- | --- | --- | --- | --- | --- | --- | --- |
| F01 | JB-062, JB-197, JB-200 | High. A guide can read the wrong person’s gas outcome. | Plan 4 · Delete Diver 1 of three. The remaining legends are 2 and 3. Their passing summary labels are 1 and 2. | Original cause · [Planner](../../src/planner.js) retains row serials. [Summary](../../src/app.js) uses array positions. Clearance uses row titles for pressure errors. For invalid rate input the controller also prefixes a second, positional label. | Maintainer and guide. Hold reliance on affected attribution. No change to the gas equation established. | X01, X02, X17 and X19. Repeat the deletion cases and check reset. | Corrected in Y01. Verify on device before relying on the readout. |
| F02 | JB-200, JB-012 | High interpretation risk. A passing projection appears below both thresholds. | Plan 4 · 120.17 and 100.34 bar compare within limits while the summary shows 120.1 and 100.3. | Original cause · The summary floors to tenths. Clearance compares before display. | Maintainer and qualified reviewer. Keep exact comparison and review how to show a boundary. | X02 including the failing 100.35 bar reserve. | Corrected in Y02. Qualified review remains open. |
| F03 | JB-110, JB-112, JB-198 | A timed leg appears deeper than the proposed limit. | Plan 4 · The SI outbound depth shows ≈ 14 m against a 13.716 m maximum. The stored wall is 13.6 m. | Original cause · [Schedule](../../src/itinerary.js) rounds a lesser depth independently of the exact maximum. | Guide and maintainer. Hold interpretation of inconsistent labels. No encoded depth breach observed. | X03. Repeat SI → US → SI, inspecting original values and elapsed time. | Corrected in Y03. Check real briefing comprehension. |
| F04 | JB-012, JB-112 | Two valid pressures can read alike at extreme precision. | Plan 4 · 86.538326 bar and 1255.132303 psi collapse in US guest labels. Converted SI detail can also coincide. | Original cause · Integer ordering survives, decimal conversion and guest rounding differ. The original units remain visible. | Maintainer. Separate readability from source retention. No practical gas discrepancy established. | X04 with adjacent source values in both directions. | Corrected in Y04. Extreme precision remains a readability concern. |
| F05 | JB-027, JB-056, JB-126 | High. A sender can paste a superseded outing. | Plan 4 · A resolves after B and replaces the shared destination while B still reports success. | Original cause · [Controller](../../src/app.js) falls back to document-only exclusion without Web Locks. An issued write cannot be withdrawn. | Maintainer and organizer. Verify the pasted content before sending. Do not rely on overlapping writes. | X05, X06 and X07. Repeat with a real supported clipboard and permissions separately. | Y05 corrected the cooperating-tab race. Verify native interruptions separately. |
| F06 | JB-004, JB-005, JB-077, JB-187 | Privacy. A guest handed an unlocked organizer tab could re-enable Pro. | An incoming invitation hides private work. The old editor returns when Pro is enabled again. | One document deliberately keeps the unfinished editor. The mode switch supplies no access control. | Guide keeps their phone. Verify separate recipients. Do not infer isolation between people on one unlocked tab. | X08 and JB-T-005. Inspect emissions using distinct synthetic markers. The earlier delivery check never set its marker. Shore 1 sets a private diver name and opens the resulting link in another profile. | Open shared-device limit. No disclosure to a separate recipient demonstrated. |
| F07 | JB-021, JB-022, JB-023, JB-109, JB-131, JB-133, JB-134, JB-199, JB-202 | Qualified and field review still required under JB-C6. | A calculated pass can include a 4.572 m leg in six seconds. Logs and model predictions differ. | Projection rate and route rate are separate. A synthetic replay cannot qualify guidance or establish field accuracy. | Qualified reviewer and local guide. Preserve the hold on independent reliance and new claims. | X09, V7 and [earlier review](../HISTORY.md#docs-verification-operational-review). Compare field controls, pressure reference, assumptions and course edition. | Open. Establish criteria and tolerances before any further reliance. No new speed mandate inferred. |
| F08 | JB-007, JB-020, JB-G3, JB-125, JB-126, JB-153, JB-032, JB-144, JB-205 | Human usability and recognition remain incompletely observed. | A software viewport cannot show sunlight readability or unprompted understanding. | Physical and assisted trials differ from browser automation. | Facilitator and device testers. Preserve the owner’s MySSI result for those codes only. | V1–V6, separately with assistive technology, large type, outdoor phones and real message clients. | Open. Record device, task, prompting and actual recovery. |
| F09 | JB-064, JB-152, JB-186 | A different map could mislead a guide. | High water in Explore, US display, metric guest and late terrain. | A local level and units leaked into proof and an incomplete raster could persist. | Fixed reference, explicit guest units and both tiles required. | [Fresh browser and delayed basin](#trinidad-delivery). | Software correction verified. Repeat on devices after atlas changes. |
| F10 | JB-042, JB-127, JB-131, JB-132, JB-188 | Older partial exercises can mislead a maintainer. | An unstructured time or an older walk case is possible in a reader fixture but unavailable in normal creation. | The codec and current editor enforce different inputs. | Maintainer. Preserve [earlier failures](../HISTORY.md#docs-verification-operational-review) and use scheduled dives in current writer tests. | X10, JB-T-132 and JB-T-188. Recheck omitted fields and all callers on reader changes. | Open reader edge cases. No migration commitment or permission to author walks. |
| F11 | JB-059, JB-060, JB-158, JB-165, JB-166, JB-171, JB-178, JB-183, JB-185, JB-186, JB-187, JB-195, JB-196 | Initial browser timeouts across editions reduce confidence in repeatability. See the correction replay and shore review. | Lake visibility waited on disabled entry. Other runs timed out during navigation, entry, display changes, ruler restart or the tap for Free swim. | Cause unconfirmed. X11 and X12 passed in isolation on unchanged inputs. | Test maintainer. Preserve each attempt. | X11, X12, [shore review](#shore-review) and complete browser replay with readiness timings. | Open repeatability. Preserve both outcomes and investigate recurrence. |
| F12 | JB-142, JB-145, JB-149, JB-153, JB-157, JB-171 | Specific prior evidence gaps remain. | A matching pressure limit may mask a different leading compartment. Pose checks alone cannot establish recognition, timing or inlet orientation. | Earlier checks were partial. A prior long browser run also stopped before final diagnostics. | Numerical reviewer, device tester and facilitator. Keep [prior exercises](../HISTORY.md#docs-verification-individual-checks) with their original evidence. | Compare different compartment leaders, actual code recipients, waiting motion, unaided recognition and return to the V. Repeat interruption at the original bookmark. | Open. Check each named ID independently without transferring a related pass. |
| F13 | JB-021, JB-025, JB-206 | High if treated as field data. The former model contradicted whole-reservoir limits. | Water remained at zero storage. A later draft met total limits but one bank went underwater too soon and the flooded area grew too fast. | A deep trough, a long-range bank cap and broad flats at similar heights. | Terrain maintainer. Constrain totals and [interval gains](../TERRAIN.md#lakewide-check). Preserve dry DEM samples. | CO-L04, CO-L17 to CO-L20, CO-P1, CO-P2, all 7,501 source rows and V7. | Tested bounds corrected. Real point depths remain unknown. Reopen with a dated, georeferenced survey. |
| F14 | JB-025, JB-053, JB-059, JB-060, JB-183, JB-184, JB-190, JB-206, JB-207 | A guest can lose an action or receive an incomplete page during an update. | A short display clipped Read the plan. An old reader lacked the label helper. An old swim could pass through a newer bed or start a stop at the wrong time. | New copy took space. Loaded scripts can span editions. | Interface maintainer. Make room for the choices and meeting on short screens. Allow the prior reader in the old shell and recover incompatible entry files. | CO-S5, CO-S6, CO-L06, CO-L11, CO-L13, CO-L16, CO-P3 to CO-P9 and the [release replay](#planner-parity). | Software checks passed. Repeat V2, V3 and V6 on actual phones after changes. |

### Prior observations

F01–F08 and F10–F12 describe inherited failure mechanisms and gaps. Their historical values and receipts apply only to the cited builds. Recheck with the Trinidad [replay inputs](#numeric-replay). F09 tracks the corrected map behavior.
