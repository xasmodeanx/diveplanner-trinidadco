# Trinidad Lake · Engineering guide

- **Scope** Trinidad 4 · Static browser guide, local tools and source delivery.
- **Status** current
- **Basis** [Owner decisions](ROADMAP.md) and [verification](VERIFICATION.md).
- **Format** 1

## Start here

| Task | Actor | First scenario |
| --- | --- | --- |
| Share South Shore or an outing | Instructor or organizer | [S1 · Sharing](CONOPS.md#scenarios) |
| Visit the site or return from a message | Guest | [S2 · First visit and return](CONOPS.md#scenarios) |
| Follow Bubbles or swim independently | Guest | [S3 · Explore](CONOPS.md#scenarios) |
| Check a plan or brief privately | Professional | [S4–S5 · Preparation and briefing](CONOPS.md#scenarios) |
| Recover a lost visit | Recipient | [S6 · Interruption](CONOPS.md#scenarios) |
| Question a number or check a build | Reviewer or maintainer | [S7–S8 · Evidence and delivery](CONOPS.md#scenarios) |

### Before relying on a result

Read the [assurance summary](VERIFICATION.md#assurance-by-obligation), [open findings](VERIFICATION.md#findings-and-gaps) and [site sources](../SOURCES.md). Check [Trinidad alongside Pueblo and Blue Hole](VERIFICATION.md#planner-parity). Review the [evidence for the estimated bed](VERIFICATION.md#south-shore-depth-review). Compare the [model controls](../TERRAIN.md#december-shoreline) with the [visitor guide](../GUIDE.md). Preserve [JB-C5 and JB-C6](CONSTRAINTS.md#constraints). Separate [operational review](VERIFICATION.md#owner-acceptance) from [Trinidad delivery](VERIFICATION.md#trinidad-delivery). Earlier evidence belongs to the [parent project](../HISTORY.md).

## Commands

| Directory | Prerequisites | Action | Expected signal | Failure and recovery |
| --- | --- | --- | --- | --- |
| Repository root | Clean tracked source, Node.js 24 and Python 3 | Run `node --test tests/*.test.cjs`. See [observations](VERIFICATION.md#results-and-evidence). | Read counts and individual assertions. Use the current source revision. | Preserve a failure with its inputs before retrying. Do not infer browser coverage. |
| Repository root | POSIX shell and fresh directory outside the project | Use [the local recipe](../../AGENTS.md#try-a-change-locally), including comparison generation, byte comparison, stage and check. | Two identical manifest hashes, then a loopback site with three choices. | If the tracked comparison differs, stop and follow [release and rollback](../RELEASE.md). Never overwrite a human edit. |
| Repository root | Playwright and Chrome, synthetic data | Run [browser checks](VERIFICATION.md#browser-replay), [phone sequence](../../tests/qa-browser/explore/QA_PLAN.md), [Trinidad review](../../tests/qa-browser/trinidad/QA_PLAN.md) and [lake checks](../../tests/qa-browser/lake/QA_PLAN.md). | Read actual guest output and observe recovery. Inspect every failure. | A fallback confirms only its path. Isolate and repeat an interrupted case, retaining both results. |
| Repository root | Python 3, Pillow with WebP for the bank check, Node.js 24 | [Rebuild the tiles and repeat the shoreline check](../TERRAIN.md#rebuild-both-tiles). | Matching files, stable shared nodes, profile and area checks pass. | Check input edition, axis order and water reference before changing expected values. |
| Repository root | Python 3.12, Pillow 13, NumPy 2.3.5 and two reference DEMs for regeneration only | [Rebuild the surroundings](../TERRAIN.md#rebuild-the-lake-surroundings). | Matching outer mesh. Both drawing ranges meet the local edge and the tested area and storage bounds. | Keep the checked-in mesh. Recheck source hashes, image dates, elevation datum and basin before changing it. |
| Repository root | Any text editor | Find a JB ID under [requirements](REQUIREMENTS.md), then its [matrix row](VERIFICATION.md#verification-matrix), case, result and findings. | One stable ID points to its purpose, component, procedure and limits. | For an old ID read [History](REQUIREMENTS.md#history) and check each successor individually. |

### Reading the records

Start with a scenario. Compare the actor’s observable result with the obligation and its individual case. A suite name or a source annotation alone supplies no pass. Search for the case ID in Results and evidence. For a changed rule trace callers and check the original counterexample too. Record the build and outstanding gaps before relying on earlier results.

## Map

| Task | Authority | Implementation | Check |
| --- | --- | --- | --- |
| Choose the supported journey | [Scenarios](CONOPS.md) and [limits](CONSTRAINTS.md) | [Entry](../../index.html) and [controller](../../src/app.js) | [Participant tasks](VERIFICATION.md#validation-cases) |
| Design a message or control | [Audience](AUDIENCE.md) and [voice](VOICE.md) | [Guest copy](../../src/guide.js) and [private prompts](../../src/presenter.js) | [Check the recipient](VERIFICATION.md#validation-cases) |
| Check the whole lake | [Coverage and limits](../TERRAIN.md#whole-lake) | [Scene](../../src/scene.js), [landscape](../../src/landscape.js) and [extent](../../tools/lake_extent.py) | [Planner parity](VERIFICATION.md#planner-parity) |
| Compare past shorelines | [Dated photos](../TERRAIN.md#rebuild-the-photographs-and-land) | [Viewer](../../src/reservoir.js) and [data preparation](../../tools/prepare_aerials.py) | [Lake review](VERIFICATION.md#whole-lake-review) |
| Change a promise or review a number | [Requirements](REQUIREMENTS.md) and [architecture](ARCHITECTURE.md) | [Clearance](../../src/clearance.js), [terrain evidence](../TERRAIN.md) and linked components | [Verification](VERIFICATION.md) |
| Plan maintenance or release | [Roadmap](ROADMAP.md) and [sustainment](../SUSTAINMENT.md) | [Packager](../../tools/stage.py) and [release procedure](../RELEASE.md) | [Evidence](VERIFICATION.md#results-and-evidence) and [release notes](../../CHANGELOG.md) |

## Open work

| Open item | Impact | Next check |
| --- | --- | --- |
| [Site and logbook](../SOURCES.md#group-pin-and-logbook) | A guest may mistake the lake pin for a shop meeting or assume a road is open. | Compare the invitation, signposted access and MySSI record on actual phones. |
| [Gas and unit labels](VERIFICATION.md#correction-replay) | A guide must match each diver to the right result. | Check row removal and recovery on a real phone with an assistive reader. |
| [Copy interruption](VERIFICATION.md#correction-replay) | An external clipboard can change after a browser tab closes. | Check the pasted invitation in a fresh tab before sending. |
| [Operating and field limits](ROADMAP.md#open-work) | A successful build cannot verify a location, equipment model or a person's comprehension. | Obtain separate qualified and field observations. |
