# Trinidad Lake · South Shore, Colorado

[Open Trinidad Lake](https://xasmodeanx.github.io/diveplanner-trinidadco/) · [Explore the whole lake](https://xasmodeanx.github.io/diveplanner-trinidadco/#lake)

Meet Bubbles and Wink on the gravel track at Trinidad Lake. Join their Adventure, explore from South Shore to the dam, or read the plan for your visit.

[Run the site](#run-a-local-copy) · [Guest and guide instructions](docs/GUIDE.md) · [Site sources](docs/SOURCES.md) · [Release notes](CHANGELOG.md)

The welcome screen says **Example dive** on a plain visit. A message from your guide opens as **Invitation** with its own meeting details. Check the site QR beside the lake name before logging a dive.

| Where to go | What to try |
| --- | --- |
| Adventure with Bubbles | Join as the third diver. Exit to the South Shore overview and resume at the same moment. Append `#adventure` to a served address to go straight there. |
| Explore on my own → Whole lake | Follow the contours from the river inlet to **North shore** and **Dam**. Choose **South Shore** to return. For dated photos, open **Lake guide → Lake level → Compare past shorelines**. [See what the data supports](docs/TERRAIN.md#whole-lake). |
| Explore on my own | Open **Shore guide → Sunken tree → Look ashore from the surface**. Compare [five viewpoints](docs/GUIDE.md#compare-the-shoreline), measure the model or try Free swim. |
| Read the plan | Check gear, park access, the meeting and proposed dive. Open the MySSI QR for **Lake Trinidad State Park South Shore** and find Emergency Information. |
| Settings → Enable Pro Mode | Prepare a dive in this tab, check the guest version and copy its link. Rehearse with Briefing and use Tools for calculations. |

[The South Shore pin](https://www.google.com/maps/search/?api=1&query=37.1362093%2C-104.5615334) marks the group’s intended area. Water can cover it. Confirm permitted parking, access, diving, conditions and the actual entry and exit with the park and your dive leader. The [South Shore model](docs/TERRAIN.md#from-fishing-contours-to-a-local-bed) estimates the slope using fishing contours, three photographed shorelines and the former river channel. The rock shelves and tree belong to the story. Never navigate or determine a real dive profile from it.

## Before you share

To share with a class, send the [public site](https://xasmodeanx.github.io/diveplanner-trinidadco/) or the whole-lake link above. The local setup below works only on your device. The Google Maps link opens the location.

An invitation is a snapshot. Anyone who receives the link can read it, make a changed copy or forward it. Use invented names and contact details for tests. For changed arrangements, create a fresh link and send it directly. Tell the group about cancellations yourself. Opening an older message still shows its own copy. Keep the original message to reopen it. Reloading clears private work.

## Run a local copy

Use a clean checkout with Node.js 24 and Python 3. The site has no package install or runtime server dependency. From the repository root on Linux or macOS, run

```sh
set -eu
node --test tests/*.test.cjs
out=$(mktemp -d)
python3 tools/stage.py "$out/build"
python3 tools/stage.py "$out/build" --check
python3 -m http.server 8000 --bind 127.0.0.1 --directory "$out/build/site"
```

Open [the staged site](http://127.0.0.1:8000/). Keep the server bound to loopback. Serve the staged folder so the browser can load the scene without exposing your checkout. See the [preview and delivery procedure](docs/RELEASE.md). Use **3D land** to check graphics. The compass and rotation buttons accompany a **2× relief** caption when the 3D view has loaded. If the aerial stays flat, read the message below the date. The [browser test commands](docs/engineering/VERIFICATION.md#browser-replay) additionally require Playwright and Chrome.

On Windows, use PowerShell 7 with Node.js 24 and Python 3 on PATH. The preview uses [HTTP/1.1](https://docs.python.org/3.12/library/http.server.html) so Chrome can reuse connections while loading the scene. With Python earlier than 3.11, omit `--protocol HTTP/1.1`. From the checkout run

```powershell
node --test tests/*.test.cjs
if ($LASTEXITCODE) { throw 'Tests failed' }
$out = Join-Path ([IO.Path]::GetTempPath()) ([guid]::NewGuid().ToString())
python tools/stage.py $out
if ($LASTEXITCODE) { throw 'Stage failed' }
python tools/stage.py $out --check
if ($LASTEXITCODE) { throw 'Check failed' }
python -m http.server 8000 --bind 127.0.0.1 --protocol HTTP/1.1 --directory (Join-Path $out 'site')
```

Invitation links include the address you opened. A link from another destination cannot open as a Trinidad invitation.

## Engineering guide

[Start with the engineering index](docs/engineering/index.md) · [Follow the first scenario](docs/engineering/CONOPS.md#scenarios) · [Review open findings](docs/engineering/VERIFICATION.md#findings-and-gaps)

**Guide checks.** The worksheet keeps the diver number beside each result and distinguishes close limits. Open a pasted invitation before sending. [Qualified and field review](docs/engineering/CONSTRAINTS.md#constraints) remains outstanding.

| Question | Start here |
| --- | --- |
| Who uses it, and where? | [Concept of operations](docs/engineering/CONOPS.md) · [Operating constraints](docs/engineering/CONSTRAINTS.md) · [Audience](docs/engineering/AUDIENCE.md) |
| What must keep working? | [Current requirements](docs/engineering/REQUIREMENTS.md) · [Individual checks](docs/engineering/VERIFICATION.md#verification-matrix) |
| Where does a change belong? | [Architecture and contracts](docs/engineering/ARCHITECTURE.md) · [Historical decisions](docs/DESIGN.md) · [Maintenance](docs/SUSTAINMENT.md) |
| What shapes the experience? | [Adventure](docs/ADVENTURE.md) · [Voice](docs/engineering/VOICE.md) · [Terrain and data sources](docs/TERRAIN.md) |
| What evidence is required? | [Verification](docs/engineering/VERIFICATION.md) · [Browser plans](tests/qa-browser/README.md) · [Field trial sequence](docs/engineering/VERIFICATION.md#participant-procedure) |
| How do we ship or recover? | [Release and rollback](docs/RELEASE.md) · [Contribution guide](AGENTS.md) |

The hosted page loads optional graphics with native JavaScript imports. A developer can open local project files using the classic scripts. Guests need a connection to open an invitation. The site provides no downloadable offline guide. See [terrain attribution and model limits](docs/TERRAIN.md). Three.js r128 and matching OrbitControls are bundled locally. See [Three.js license](vendor/three-LICENSE.txt). Selected Lucide 1.8.0 paths are bundled with their [license](vendor/lucide-LICENSE.txt). The QR encoder is [qrcode-generator 1.4.4](vendor/qrcode-LICENSE.txt) with line endings and trailing whitespace normalized. The local QR reader uses [jsQR 1.4.0](vendor/jsQR-LICENSE.txt). The welcome artwork is an original illustration. Explore uses three [USDA photographs and USGS terrain grids](docs/SOURCES.md#landscape-history-and-art). See [project license](LICENSE).
