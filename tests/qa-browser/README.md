# Trinidad Lake · Browser regression plans

**[Trinidad 3 · Whole lake](lake/QA_PLAN.md)** — Check the river inlet, both shores and dam, dated photos, failed requests, phone and keyboard navigation, and the return to South Shore. Use the [staged lake suite](lake.cjs).

**[Trinidad 3 · Site identity and guest copy](trinidad/QA_PLAN.md)** · Start with the [site suite](trinidad.cjs) against a clean stage. Check the pin, site QR, high water, delayed tiles, a mixed itinerary and a separate recipient.

**[Trinidad 3 · From land and water](shore/QA_PLAN.md)** · Run [the staged browser checks](shore.cjs) and [terrain tests](../shore.test.cjs). Inspect all five viewpoints, measure at High in both units, change the water level, interrupt graphics loading and check recovery from an older page or tile. Compare the [local profiles](../../docs/TERRAIN.md#profile-and-shoreline-checks).

For Trinidad 3 run the [browser filter and current commands](../../docs/engineering/VERIFICATION.md#browser-replay). Use the One visit exercise for current Pro behavior. Previous partial invitations, speaker handoffs, question notes and scenario selectors belong to historical checks. Use the current staged workshop and standalone comparison scripts.

**[Trinidad 3 · One visit](explore/QA_PLAN.md)** · The current phone sequence covers packing, park entry, emergency contacts, guest arrival, South Shore, Free swim and one Pro plan. Run [delivery](delivery.cjs) against the staged root. Use `413fa58` for the prior draft, old URLs and earlier test selectors.

Run [the focused checks](critical.cjs) in a disposable browser with Playwright available to Node. The test intercepts requests locally and substitutes a shared destination. Check the [expected observations and recovery](../../docs/engineering/VERIFICATION.md#correction-replay). The older suite names keep their original Plan 4 filter for repeatability.

For retired workflows use the [original test index](../../docs/HISTORY.md#browser-exercises) with the corresponding source revision. The unfiltered outing file includes retired selectors.
