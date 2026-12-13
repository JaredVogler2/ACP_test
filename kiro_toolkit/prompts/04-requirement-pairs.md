# 04 · Requirement Pairs

Follow [the shared contract](../CONTRACT.md). Read [the ACP build contract](../../prompt_build_series/BUILD_CONTRACT.md), especially sections 6 and 8. Use Stage 00's toolkit shell. Run the examples without the browser, backend, MCP server or Kiro. Use the Stage 01a task IDs and the Stage 03 notebook event format. Defer verdicts to 05a.

## Build

Implement a TypeScript library and the `requirement-pairs` CLI under `packages/kiro-toolkit/src/requirement-pairs/`. Help a developer turn a Kiro spec into a small set of executable interaction tests and trace a failing assertion back to both requirements.

1. Run the named individual tests for every approved acceptance check before generating combinations. In the coding fixture, assert inclusion of a job on the last day, exclusion of CC3, an empty answer with valid dates and the correct aircraft subtotals. Map observations back to C3/C4 and R1 through R5. Preserve individual failures even when all generated combinations succeed.
2. Accept a versioned JSON sidecar with stable EARS requirement IDs, source headings, named factors, finite labeled values, defaults, forbidden tuples and a registered fixture adapter ID. Show the corresponding WHEN or IF condition and SHALL outcome for each ID. Require explicit author approval of this mapping. Flag unmapped prose. Reject duplicate or dangling IDs, empty domains, contradictory mappings and unknown adapters. Treat all text as data.
3. Enumerate feasible assignments within a documented size limit. Compute every reachable pair of values across distinct factors. Choose a deterministic covering set within the requested case budget using bounded search and stable lexical tie breaking. Report excluded pairs with constraint reasons, uncovered pairs, search exhaustion and the input digest. Never certify coverage from a partial search of the feasible domain.
4. Emit Stage 00 results with case IDs, assignments, requirement links, expected and observed field differences, and a replay command. Support `--dry-run` and `--case <id>` replay. Export pure functions so a project can bind a trusted test adapter at build time. Never load executable paths from specs.
5. Supply inactive Kiro spec and skill templates with requirements, design, tasks and a `SKILL.md` walkthrough. Show how to review a mapping, preview the matrix, run tests and promote a witnessed failure into a permanent regression test. Leave active configuration untouched.

Provide this runnable example from the repository root.

```sh
npm run toolkit -- requirement-pairs --example permissions --budget 9
```

## Test

Test a duplicate requirement, a forbidden pair and a budget too small for coverage. Verify that preview executes no adapter and replay reproduces the same field differences.

Freeze two self-authored families, independent expected outputs and fault definitions before generating either suite. Use three factors with three values each and all 27 combinations per family.

- **Permissions.** Exercise a pure TypeScript permission reducer with matching, stale or foreign ownership, pending, cancelled or already resolved state, and allow, deny or cancel input. Only a matching pending request may transition. Compare the full next state, selected option, reply destination and exact emitted events. Check that a stale approval after cancellation sends no reply and leaves the active turn intact.
- **Synthetic summary.** Use copies of [the jobs](../../reference/demo_jobs.json). Cross aircraft scope (all, DEMO-102, DEMO-103), inclusive window (December 1 to 7, December 7 alone, empty January 2027) and input variation (original, reversed order, changed planned hours on J102-03). Verify actual CC4 hours, count, sorted IDs and every aircraft group against independently enumerated contributor sets. Cross-check [published expectations](../../reference/expected_results.json) where applicable.

Use two differently structured correct implementations per family. Freeze four interaction faults per family with expected differing fields before viewing selected cases. Include wrong reply ownership and wrong attribution at unchanged totals. Keep fault predicates and reference tables outside the generator. If one author supplies both sides, label that limitation. Run exhaustive truth tables separately to identify observable faults. Include a three-factor fault as a diagnostic outside the eight and report surviving faults.

Compare nine distinct generated cases per family against nine hand-selected boundary cases covering defaults, each single-factor change and two risky combinations. Freeze these baseline cases first. Give both arms the same full-output assertions, fixtures, fault implementations and execution limits. Record the first discriminating case and field for each fault. Count each fault once per arm. Keep crashes, missing outputs and timeouts as failed assignments.

```sh
npm run toolkit -- requirement-pairs --help
npm run toolkit:test -- requirement-pairs
npm run toolkit:check
```

## Decide

Require 27/27 reachable value pairs per family, deterministic replay, zero false failures across both arms' 72 correct implementation runs and zero execution failures. Advance only if all eight seeded faults are observable exhaustively and the generated suite detects strictly more than the boundary suite with no family regression. Preserve ties, losses and inconclusive runs. Pair coverage cannot guarantee detection of higher-order faults.

## Handoff

Document the interface, opt-in templates, commands, denominators, failed cases and decision in `docs/kiro-toolkit/requirement-pairs.md`. Record deterministic offline evidence separately from simulated permissions. Leave live Kiro verification NOT RUN. Return the next stage from the shared sequence.
