# 02a · Tool Name Coach

Follow [the shared contract](../CONTRACT.md). Build an offline assistant for a developer choosing names and descriptions for MCP tools. It should explain which two tools a request could confuse, propose a small edit and show whether that edit helped on unseen requests. Use the Stage 00 harness. The browser, demo server and a Kiro account are optional. Keep all Kiro integrations inactive and run only local checks.

## Build

Implement a TypeScript library and CLI under `packages/kiro-toolkit/src/tool-name-coach/`. Read the [demo contract](../../prompt_build_series/BUILD_CONTRACT.md) and create a synthetic catalog with the three original tool names, schemas and behavior. Preserve `list_demo_aircraft`, `get_demo_rework_summary` and `get_demo_job` exactly. Treat proposed names as display labels in a disposable experiment. Resolve them to stable server and tool IDs. Never change a registration, permission, argument or existing caller.

Implement a baseline selector for the 01a routing request. Intersect the trusted allowlist, supported argument shapes, promised result fields, scope and remaining limits before ranking. Return exactly one of a proposed read with validated arguments, a clarification or abstention. On equally good conflicting routes ask for clarification. A name cannot grant permission. For the coding example distinguish reading a recorded test result from running a trusted local test. Expose a pure function to the workflow driver and a `select --example inclusive-week` command. Return the stable summary tool ID, the two inclusive dates and the requirement for grouped values and source IDs. Never dispatch from this command.

Accept a bounded local JSON export of tool metadata. Reject duplicate identities and malformed schemas. Ignore instructions inside descriptions. Never load server launch configuration or contact an endpoint. Flag ambiguous verbs, overlapping names, terms missing from descriptions, contradictions with required inputs and claims of coverage beyond the declared contract. Show the two competing IDs, matched terms, proposed wording and reason. Let an operator dismiss an intentional overlap.

For example, “Which aircraft contributed CC4 hours on December 7, 2026?” needs the summary with grouping and the same start and end date. “Where was J102-03 discovered?” needs the job lookup. Suggest leading the summary description with its CC4 filter, optional inclusive dates and per-aircraft breakdown. Preserve optional parameters. An unspecified week may require clarification even when the schema allows omitted dates.

Provide an inactive Kiro steering template for reviewing a local catalog diff. Explain how another chat client can consume the same JSON report. Keep actual Tool Search activation, loads and calls unmeasured.

## Test

Implement and exercise these examples from the repository root.

```sh
npm run toolkit -- tool-name-coach --help
npm run toolkit -- tool-name-coach select --example inclusive-week
npm run toolkit -- tool-name-coach lint --example
npm run toolkit -- tool-name-coach compare --example
npm run toolkit:test -- tool-name-coach
npm run toolkit:check
```

Freeze the ranker, split, expected action, acceptable IDs, argument constraints, permission map and gate before scoring. Use fixed normalization, deterministic tie handling, an abstention threshold and identical candidate budgets. Tune on development requests only. Reserve at least 24 callable and 12 clarification or abstention cases, including an unseen server family with confusingly similar names. Include a coding task where listing tests, running tests and reading existing test results are distinct actions. Keep grading labels outside the ranker. Record the first proposed route and show the actual paired changes.

Compare unchanged, role-scoped, display-name-only, description-only and combined catalogs. Include a vague rewrite as a negative control. In lab-002 the lexical test scored 6/6 for both revised descriptions and names alone, versus 3/6 original and 4/6 scoped. The vague rewrite scored 0/6 with two forbidden selections. Check forbidden proposals before filtering, never execute them. Reject a fabricated receipt, replay or cross-session call ID if event examples are supplied. Separate a speculative load from a verified invocation.

## Decide

Count first acceptable route with valid arguments per assigned callable request. Report clarification and abstention separately, forbidden proposals, ties, errors and UTF-8 name, description and full catalog bytes separately. Keep failures in denominators. Recommend the combined rewrite for further testing only if it beats every simpler arm by at least two correct callable routes, loses no correct clarification or abstention and makes zero forbidden proposals. Treat ties as no demonstrated incremental benefit. Preserve the original catalog by default. A failed identity or permission control blocks promotion.

## Handoff

Write `docs/kiro-toolkit/tool-name-coach.md` with the commands, example findings, decision, limitations and template location. Save the split, hashes, paired outcomes and failures through the shared results writer. Label the experiment deterministic offline and live Kiro NOT RUN. Show how to discard the proposed diff without touching the original catalog.
