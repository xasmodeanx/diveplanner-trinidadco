# Trinidad Lake · Delivery and rollback

The source repository is [xasmodeanx/diveplanner-trinidadco](https://github.com/xasmodeanx/diveplanner-trinidadco). Its default branch is `main`. [GitHub Pages](https://xasmodeanx.github.io/diveplanner-trinidadco/) serves the repository root from `main`. Merging to that branch starts a public rebuild. Recheck the publishing branch and path before any delivery. A source merge, hosting change and permission to rely on a dive plan are separate decisions.

## Build a candidate

1. Identify the working revision, target branch tip, relevant PRs and any configured deployment. Preserve independent work. Record the prior known-good revision and, if hosted, the manifest and address.
2. Use a clean checkout. Update the displayed edition, changed asset keys including lazy imports, comparison template, tests and release notes together. Keep each new label unique.
3. Generate the public comparison only from the fixed synthetic command below. Check the exit status before replacing the tracked file. Stage both packages into fresh directories outside the checkout.

```sh
set -eu
out=$(mktemp -d)
node tools/compare.cjs > "$out/compare.html"
cmp "$out/compare.html" compare.html
python3 tools/stage.py "$out/release"
python3 tools/stage.py "$out/release" --check
python3 tools/stage.py "$out/trial" --preview
python3 tools/stage.py "$out/trial" --preview --check
```

When intentionally regenerating after an edit, inspect the difference, copy the verified output into the root and rerun the checks. Reject an unexpanded template, symlink, private trace or additional file. The manifest maps paths to SHA-256 digests. Store it with the test record outside the served directory.

## Identify the build under test

Look for **Trinidad 4** under **About Trinidad Lake → Software and license**. The welcome label describes the example or invitation. Its title carries the build name. Check the HTML, styles, scripts, dynamic imports, audio and artwork for the matching `Trinidad4` asset key. The readable label is a convenience. Compare the actual staged files against the manifest generated for the proposed Git tree. Keep the revision and manifest together. Test fresh visits as well as a warm tab. Older or mixed files must not open an invitation under a different site, route or replay clock. A bounded retry may recover a connected load. Otherwise show the update notice and keep the written guide available.

## Test and publish the preview

Use [local setup](../README.md#run-a-local-copy) and [browser replay](engineering/VERIFICATION.md#browser-replay). Serve only the generated site directory. Test the ordinary address, `#adventure`, `#lake`, a current synthetic invitation, damaged links and missing graphics. Check the actual pasted address in a separate session. A loopback link works only on that machine.

If hosted preview is authorized, verify the exact owner, repository, address and prior deployment before publishing the reviewed static subtree. Check content type, asset paths below the repository prefix, the full manifest, absence of tests and development documents and the real browser flow. Keep private data, preview inputs and captures out of the deployment.

### Retired addresses

Do not use another lake’s class or test site as a Trinidad address. Invitation hashes are destination-specific. Changing just the host cannot convert an older plan. The old distribution evidence is [historical](HISTORY.md).

## Before promoting the source PR

Review the full diff and the individual [checks](engineering/VERIFICATION.md). Run the Node suite, [the local tiles and shoreline comparison](TERRAIN.md#rebuild-both-tiles), [the whole lake](TERRAIN.md#rebuild-the-lake-surroundings), the synthetic comparison, stage checks and browser cases against the same candidate. Inspect public source and package for private material and regressions. Record unresolved real-device and field work. Recheck the target and reviewed head before the authorized merge. Confirm the resulting tree, remote branch and any configured build. Preserve the previous revision and delivery evidence.

[_config.yml](../_config.yml) excludes development files and the default theme from root-based Pages. Check the build revision, public HTTPS response and deployed file hashes against the site portion of the manifest. Check that the engineering docs, tools, private inputs and tests are absent from the site. Open the public guide with #lake, inspect North shore and Dam, then choose Lake guide → Lake level → Compare past shorelines. Switch years. Use Back and To South Shore to return to the dive site. Recheck the guest plan and comparison page. The local preview option makes no hosting changes.

## Recover

For wrong destinations, exposed details, unreliable outputs or mismatched assets, stop distribution. Record the affected revision and steps with synthetic data. Notify the responsible owner privately. Preserve unrelated changes. Prepare a reviewed corrective PR or revert to a known-good Trinidad tree, repeat the relevant checks and verify the resulting branch and any actual deployment. The deployment before Trinidad 4 was [Trinidad 3](https://github.com/xasmodeanx/diveplanner-trinidadco/commit/a4c2d02eeaeda9ea459029129da351168d994ce7), manifest SHA-256 `8b73269f2222d940d1b61c76136d5f4ba5c47596630a24fec0f9b1d1995c780a`. It has the earlier [South Shore slope and example swim](TERRAIN.md#profile-and-shoreline-checks). Restore its matching reader, tiles and interaction code together. Recheck invitations and model depths. The original parent tree points at another lake and is unsuitable as a live rollback. If there is no verified Trinidad build, use [the holding page](../tools/hold.html) only with hosting approval. A rollback cannot revoke an invitation or remove information people already copied. Contact affected recipients directly through the organizer.
